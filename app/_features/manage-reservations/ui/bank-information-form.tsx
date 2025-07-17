import type { GetState, OnBack, OnNext, State } from '@formity/react'
import { formOptions } from '@tanstack/react-form'
import { AnimatePresence, motion, type MotionProps } from 'motion/react'
import type { FC } from 'react'
import { useCallback, useEffect, useMemo } from 'react'

import {
	type BankInformationDto,
	BankInformationSchema,
	type FormityStatus
} from '@/features/manage-reservations/models'
import { BackButton, InputRow, NextButton } from '@/shared/kit'
import { useAppForm } from '@/shared/models'

function saveState(state: State) {
	localStorage.setItem('state', JSON.stringify(state))
}

export const BankInformationForm: FC<{
	id: string
	status: FormityStatus
	onChangeStatus: (status: FormityStatus) => void
	getState: GetState
	defaultValues: BankInformationDto
	onNext: OnNext
	onBack: OnBack
}> = ({
	id,
	defaultValues,
	onNext,
	onBack,
	status,
	onChangeStatus,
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
		onSubmit: () => values.onNext(store.state.values),
		validators: {
			onSubmit: BankInformationSchema
		}
	})

	const {
		handleSubmit,
		AppForm: Form,
		AppField: Field,
		store
	} = useAppForm({
		...formOpt
	})

	useEffect(() => {
		const unsubscribe = store.subscribe(({ currentVal }) => {
			const state = getState(currentVal)
			saveState(state)
		})

		const state = getState(store.state.values)
		saveState(state)
		return unsubscribe
	}, [store, getState])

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
					className="flex flex-col gap-6"
					onSubmit={(e) => {
						e.preventDefault()
						e.stopPropagation()
						handleSubmit()
					}}
				>
					<Form>
						<div className="grid gap-4">
							<div className="flex-col flex items-start md:flex-row">
								<Field name="name">
									{({ TextField }) => (
										<TextField placeholder="اختر المصرف" label="اختر المصرف" />
									)}
								</Field>
							</div>
							<InputRow>
								<Field name="accountName">
									{({ TextField }) => (
										<TextField placeholder="اسم الحساب" label="اسم الحساب" />
									)}
								</Field>
								<Field name="accountNumber">
									{({ TextField }) => (
										<TextField label="رقم الحساب" placeholder="رقم الحساب" />
									)}
								</Field>
							</InputRow>
							<div className="flex my-4 justify-between">
								<NextButton disabled={status.submitting}>التالي</NextButton>
								<BackButton onBack={values.onBack}>رجوع</BackButton>
							</div>
						</div>
					</Form>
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
