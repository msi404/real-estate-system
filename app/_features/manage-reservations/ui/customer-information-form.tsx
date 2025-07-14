import type { OnNext } from '@formity/react'
import { formOptions } from '@tanstack/react-form'
import { AnimatePresence, motion, type MotionProps } from 'motion/react'
import type { FC } from 'react'
import { useCallback, useMemo } from 'react'

import {
	type CustomerInformationDto,
	CustomerInformationSchema,
	type FormityStatus
} from '@/features/manage-reservations/models'
import { NextButton } from '@/shared/kit'
import { useAppForm } from '@/shared/models'
import { Button, DialogClose, DialogFooter } from '@/shared/ui'

const genderTypes: { value: number; label: string }[] = [
	{
		value: 1,
		label: 'ذكر'
	},
	{
		value: 2,
		label: 'انثى'
	}
]

const materialStatusTypes: { value: string; label: string }[] = [
	{
		value: 'married',
		label: 'متزوج'
	},
	{
		value: 'divorced',
		label: 'مطلق'
	}
]

export const CustomerInformationForm: FC<{
	id: string
	status: FormityStatus
	onChangeStatus: (status: FormityStatus) => void
	defaultValues: CustomerInformationDto
	onNext: OnNext
	disabled?: boolean
}> = ({
	defaultValues,
	onNext,
	disabled = false,
	status,
	onChangeStatus,
	id
}) => {
	const handleNext = useCallback<OnNext>(
		(values) => {
			onChangeStatus({ type: 'formity', moving: 'next', submitting: false })
			setTimeout(() => onNext(values), 0)
		},
		[onNext, onChangeStatus]
	)

	const values = useMemo(
		() => ({ onNext: handleNext, status }),
		[handleNext, status]
	)

	const formOpt = formOptions({
		defaultValues,
		onSubmit: () => values.onNext(store.state.values),
		validators: {
			onSubmit: CustomerInformationSchema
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
				// inert={Boolean(status.moving)}
				animate={{
					x: 0,
					opacity: 1,
					transition: { delay: 0.25, duration: 0.25 }
				}}
				{...motionProps(status.moving)}
				className="flex flex-col gap-6 h-full"
			>
				<form
					onSubmit={(e) => {
						e.preventDefault()
						e.stopPropagation()
						handleSubmit()
					}}
				>
					<Form>
						<div className="grid gap-4 flex-row-reverse">
							<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
								<Field name="firstName">
									{({ TextField }) => (
										<TextField placeholder="الاسم الاول" label="الاسم الاول" />
									)}
								</Field>
								<Field name="middleName">
									{({ TextField }) => (
										<TextField
											label="الاسم الاوسط"
											placeholder="الاسم الاوسط"
										/>
									)}
								</Field>
							</div>
							<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
								<Field name="thirdName">
									{({ TextField }) => (
										<TextField
											placeholder="الاسم الثالث"
											label="الاسم الثالث"
										/>
									)}
								</Field>
								<Field name="fourthName">
									{({ TextField }) => (
										<TextField
											placeholder="الاسم الرابع"
											label="الاسم الرابع"
										/>
									)}
								</Field>
							</div>
							<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
								<Field name="surname">
									{({ TextField }) => (
										<TextField placeholder="اللقب" label="اللقب" />
									)}
								</Field>
								<Field name="jobTitle">
									{({ TextField }) => (
										<TextField placeholder="المهنة" label="المهنة" />
									)}
								</Field>
							</div>
							<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
								<Field name="gender">
									{({ SelectField }) => (
										<SelectField
											options={genderTypes}
											label="الجنس"
											placeholder="الجنس"
										/>
									)}
								</Field>
								<Field name="materialStatus">
									{({ SelectField }) => (
										<SelectField
											options={materialStatusTypes}
											label="الحالة الاجتماعية"
											placeholder="الحالة الاجتماعية"
										/>
									)}
								</Field>
							</div>
							<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
								<Field name="ownershipPercentage">
									{({ PercentageField }) => (
										<PercentageField
											placeholder="% نسبة الملكية"
											label="نسبة الملكية %"
										/>
									)}
								</Field>
								<Field name="phoneNumber">
									{({ PhoneField }) => (
										<PhoneField
											label="رقم الهاتف"
											placeholder="+964 0000 000 0000"
										/>
									)}
								</Field>
							</div>
							<div className="flex-col flex items-start md:flex-row">
								<Field name="birthDate">
									{({ DatePickerField }) => (
										<DatePickerField label="تاريخ الميلاد" />
									)}
								</Field>
							</div>
							<DialogFooter className="my-4">
								<NextButton disabled={disabled}>التالي</NextButton>
								<DialogClose asChild>
									<Button type="button" variant="outline">
										الغاء
									</Button>
								</DialogClose>
							</DialogFooter>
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
