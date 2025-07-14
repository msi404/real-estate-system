import type { OnBack, OnNext } from '@formity/react'
import { formOptions } from '@tanstack/react-form'
import { AnimatePresence, motion, type MotionProps } from 'motion/react'
import type { FC } from 'react'
import { useCallback, useMemo } from 'react'
import { object } from 'valibot'

import {
	type FormityStatus,
	type PriceInformationAndPropertyDto,
	PriceInformationSchema
} from '@/features/manage-reservations/models'
import { PriceInformationForm } from '@/features/manage-reservations/ui'
import { BackButton, NextButton } from '@/shared/kit'
import { useAppForm } from '@/shared/models'

const PriceInformationAndPropertySchema = object({
	...PriceInformationSchema.entries
})

export const PriceInformationAndPropertyForm: FC<{
	id: string
	status: FormityStatus
	onChangeStatus: (status: FormityStatus) => void
	defaultValues: PriceInformationAndPropertyDto
	onNext: OnNext
	onBack: OnBack
}> = ({ id, defaultValues, onNext, onBack, status, onChangeStatus }) => {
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
		() => ({ onNext: handleNext, onBack: handleBack, status }),
		[handleNext, handleBack, status]
	)

	const formOpt = formOptions({
		defaultValues,
		onSubmit: () => values.onNext(form.store.state.values),
		validators: {
			onSubmit: PriceInformationAndPropertySchema
		}
	})

	const form = useAppForm({
		...formOpt
	})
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
						form.handleSubmit()
					}}
				>
					<form.AppForm>
						<div className="grid gap-4">
							<PriceInformationForm
								// eslint-disable-next-line @typescript-eslint/ban-ts-comment
								//@ts-expect-error
								form={form}
							/>
							<div className="flex my-4 justify-between">
								<NextButton disabled={status.submitting}>التالي</NextButton>
								<BackButton onBack={values.onBack}>رجوع</BackButton>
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
