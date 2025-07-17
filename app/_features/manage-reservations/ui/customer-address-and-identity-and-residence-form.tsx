import type { GetState, OnBack, OnNext, State } from '@formity/react'
import { formOptions } from '@tanstack/react-form'
import { AnimatePresence, motion, type MotionProps } from 'motion/react'
import type { FC } from 'react'
import { useCallback, useEffect, useMemo } from 'react'
import { object } from 'valibot'

import {
	CustomerAddressSchema,
	type CustomerAndAddressAndIdentityAndResidenceDto,
	CustomerIdentitySchema,
	CustomerResidenceSchema,
	type FormityStatus
} from '@/features/manage-reservations/models'
import {
	CustomerAddressForm,
	CustomerIdentityForm,
	CustomerResidenceForm
} from '@/features/manage-reservations/ui'
import { useAppForm } from '@/shared/models'

function saveState(state: State) {
	localStorage.setItem('state', JSON.stringify(state))
}

const CustomerAndAddressAndIdentityAndResidenceSchema = object({
	...CustomerAddressSchema.entries,
	...CustomerIdentitySchema.entries,
	...CustomerResidenceSchema.entries
})

export const CustomerAddressAndIdentityAndResidenceForm: FC<{
	id: string
	status: FormityStatus
	onChangeStatus: (status: FormityStatus) => void
	getState: GetState
	defaultValues: CustomerAndAddressAndIdentityAndResidenceDto
	onNext: OnNext
	onBack: OnBack
}> = ({
	defaultValues,
	onNext,
	onBack,
	status,
	onChangeStatus,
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
		onSubmit: () => values.onNext(form.store.state.values),
		validators: {
			onSubmit: CustomerAndAddressAndIdentityAndResidenceSchema
		}
	})

	const form = useAppForm({
		...formOpt
	})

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
							<CustomerAddressForm form={form} />
							<CustomerIdentityForm form={form} />
							<CustomerResidenceForm form={form} />
							<div className="flex my-4 justify-between">
								<form.NextButton disabled={status.submitting}>
									التالي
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
