import type { GetState, OnBack, OnNext, State } from '@formity/react'
import { formOptions } from '@tanstack/react-form'
import parsePhoneNumber from 'libphonenumber-js'
import { AnimatePresence, motion, type MotionProps } from 'motion/react'
import type { FC } from 'react'
import { useCallback, useEffect, useMemo } from 'react'

import type {
	BankInformationDto,
	CustomerAndAddressAndIdentityAndResidenceDto,
	CustomerInformationDto,
	FormityStatus
} from '@/features/manage-reservations/models'
import { FieldContainer } from '@/shared/kit'
import { useAppForm } from '@/shared/models'
import { Card } from '@/shared/ui'

function saveState(state: State) {
	localStorage.setItem('state', JSON.stringify(state))
}

export const ReviewInformation: FC<{
	defaultValues: CustomerInformationDto &
		CustomerAndAddressAndIdentityAndResidenceDto &
		BankInformationDto
	id: string
	status: FormityStatus
	getState: GetState
	onChangeStatus: (status: FormityStatus) => void
	onNext: OnNext
	onBack: OnBack
}> = ({
	defaultValues,
	onBack,
	onChangeStatus,
	onNext,
	status,
	id,
	getState
}) => {
	const handleNext = useCallback<OnNext>(
		(values) => {
			onChangeStatus({ type: 'formity', moving: 'next', submitting: false })
			setTimeout(() => onNext(values), 0)
		},
		[onNext, onChangeStatus]
	)

	const handleBack = useCallback<OnBack>(
		(values) => {
			onChangeStatus({ type: 'formity', moving: 'back', submitting: false })
			setTimeout(() => onBack(values), 0)
		},
		[onBack, onChangeStatus]
	)
	const values = useMemo(
		() => ({ onNext: handleNext, onBack: handleBack, status, getState }),
		[handleNext, handleBack, status, getState]
	)

	const formOpt = formOptions({
		defaultValues,
		onSubmit: () => values.onNext(form.store.state.values)
	})

	const form = useAppForm({
		...formOpt
	})

	const phone = parsePhoneNumber(form.store.state.values.phoneNumber, 'IQ')

	useEffect(() => {
		const unsubscribe = form.store.subscribe(({ currentVal }) => {
			const state = getState(currentVal)
			saveState(state)
		})

		const state = getState(form.store.state.values)
		saveState(state)
		return unsubscribe
	}, [form.store, getState])

	return (
		<AnimatePresence
			mode="popLayout"
			initial={true}
			onExitComplete={() => {
				onChangeStatus({ type: 'formity', moving: false, submitting: false })
			}}
		>
			<motion.div
				key={id}
				animate={{
					x: 0,
					opacity: 1,
					transition: { delay: 0.1, duration: 0.25 }
				}}
				{...motionProps(status.moving)}
				className="flex flex-col gap-6 h-full"
			>
				<form
					onSubmit={(e) => {
						e.preventDefault()
						e.stopPropagation()
						form.handleSubmit()
					}}
				>
					<form.AppForm>
						<div className="grid gap-4">
							<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
								<Card className="flex-1 rounded-md overflow-clip">
									<FieldContainer className="text-start flex-col">
										<span className="text-slate-400">الاسم الاول</span>
										<div>{form.store.state.values.firstName}</div>
									</FieldContainer>
									<FieldContainer className="text-start flex-col">
										<span className="text-slate-400">الاسم الاوسط</span>
										<div>{form.store.state.values.middleName}</div>
									</FieldContainer>
									<FieldContainer className="text-start flex-col">
										<span className="text-slate-400">الاسم الثالث</span>
										<div>{form.store.state.values.thirdName}</div>
									</FieldContainer>
									<FieldContainer lastItem className="text-start flex-col">
										<span className="text-slate-400">الاسم الرابع</span>
										<div>{form.store.state.values.fourthName}</div>
									</FieldContainer>
								</Card>
								<Card className="rounded-md overflow-clip">
									<FieldContainer className="text-start flex-col">
										<span className="text-slate-400">المحافظة</span>
										<div>{form.store.state.values.govId}</div>
									</FieldContainer>
									<FieldContainer className="text-start flex-col">
										<span className="text-slate-400">المهنة</span>
										<div>{form.store.state.values.jobTitle}</div>
									</FieldContainer>
									<FieldContainer className="text-start flex-col">
										<span className="text-slate-400">الحالة الاجتماعية</span>
										<div>{form.store.state.values.materialStatus}</div>
									</FieldContainer>
									<FieldContainer lastItem className="text-start flex-col">
										<span className="text-slate-400">رقم الهاتف</span>
										<div>
											{phone?.formatNational().split(' ').reverse().join(' ')}
										</div>
									</FieldContainer>
								</Card>
							</div>
							<div className="flex my-4 justify-between">
								<form.NextButton disabled={status.submitting}>
									انشاء
								</form.NextButton>
								<form.BackButton onBack={values.onBack}>رجوع</form.BackButton>
							</div>
						</div>
					</form.AppForm>
				</form>
			</motion.div>
		</AnimatePresence>
	)
}

function motionProps(animate: 'next' | 'back' | false): MotionProps {
	switch (animate) {
		case 'next':
			return {
				initial: { x: 50, opacity: 0 },
				exit: {
					x: -50,
					opacity: 0,
					transition: { delay: 0, duration: 0.25 }
				}
			}
		case 'back':
			return {
				initial: { x: -50, opacity: 0 },
				exit: {
					x: 50,
					opacity: 0,
					transition: { delay: 0, duration: 0.25 }
				}
			}
		default:
			return {}
	}
}
