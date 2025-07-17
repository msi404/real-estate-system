import type { GetState, OnNext, State } from '@formity/react'
import { formOptions } from '@tanstack/react-form'
import { AnimatePresence, motion, type MotionProps } from 'motion/react'
import type { FC } from 'react'
import { useCallback, useEffect, useMemo, useState } from 'react'

import {
	type CustomerInformationDto,
	CustomerInformationSchema,
	type FormityStatus
} from '@/features/manage-reservations/models'
import { NextButton } from '@/shared/kit'
import { useAppForm } from '@/shared/models'
import { Button } from '@/shared/ui'

function saveState(state: State) {
	localStorage.setItem('state', JSON.stringify(state))
}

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

const materialStatusTypesMale: { value: string; label: string }[] = [
	{ value: 'married', label: 'متزوج' },
	{ value: 'divorced', label: 'مطلق' },
	{ value: 'single', label: 'اعزب' },
	{ value: 'widowed', label: 'ارمل' }
]

const materialStatusTypesFemale: { value: string; label: string }[] = [
	{ value: 'married', label: 'متزوجة' },
	{ value: 'divorced', label: 'مطلقة' },
	{ value: 'single', label: 'عزباء' },
	{ value: 'widowed', label: 'ارملة' }
]

const jobTitleOptionsMale: { value: string; label: string }[] = [
	{ value: 'مهندس', label: 'مهندس' },
	{ value: 'طبيب', label: 'طبيب' },
	{ value: 'مدرس', label: 'مدرس' },
	{ value: 'محاسب', label: 'محاسب' },
	{ value: 'كاسب', label: 'كاسب' },
	{ value: 'محامي', label: 'محامي' },
	{ value: 'موظف', label: 'موظف' },
	{ value: 'عامل', label: 'عامل' },
	{ value: 'تاجر', label: 'تاجر' },
	{ value: 'طالب', label: 'طالب' },
	{ value: 'اخرى', label: 'اخرى' }
]

const jobTitleOptionsFemale: { value: string; label: string }[] = [
	{ value: 'مهندسة', label: 'مهندسة' },
	{ value: 'طبيبة', label: 'طبيبة' },
	{ value: 'مدرسة', label: 'مدرسة' },
	{ value: 'محاسبة', label: 'محاسبة' },
	{ value: 'ربة بيت', label: 'ربة بيت' },
	{ value: 'محامية', label: 'محامية' },
	{ value: 'موظفة', label: 'موظفة' },
	{ value: 'طالبة', label: 'طالبة' },
	{ value: 'اخرى', label: 'اخرى' }
]

export const CustomerInformationForm: FC<{
	id: string
	status: FormityStatus
	onChangeStatus: (status: FormityStatus) => void
	getState: GetState
	defaultValues: CustomerInformationDto
	onNext: OnNext
}> = ({ defaultValues, onNext, status, onChangeStatus, id, getState }) => {
	const handleNext = useCallback<OnNext>(
		(values) => {
			onChangeStatus({ type: 'formity', moving: 'next', submitting: false })
			setTimeout(() => onNext(values), 0)
		},
		[onNext, onChangeStatus]
	)

	const values = useMemo(
		() => ({ onNext: handleNext, status, getState }),
		[handleNext, status, getState]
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

	useEffect(() => {
		const unsubscribe = store.subscribe(({ currentVal }) => {
			const state = getState(currentVal)
			saveState(state)
		})

		const state = getState(store.state.values)
		saveState(state)
		return unsubscribe
	}, [store, getState])

	const setRerender = useState(0)[1]
	useEffect(() => {
		const unsubscribe = store.subscribe(() => {
			setRerender((v) => v + 1)
		})
		return unsubscribe
	}, [store])

	const genderSelected =
		store.state.values.gender === 1 || store.state.values.gender === 2
	const jobTitleOptions =
		store.state.values.gender === 2
			? jobTitleOptionsFemale
			: jobTitleOptionsMale
	const materialStatusTypes =
		store.state.values.gender === 2
			? materialStatusTypesFemale
			: materialStatusTypesMale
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
					transition: { delay: 0.1, duration: 0.25 }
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
								<Field name="gender">
									{({ SelectField }) => (
										<SelectField
											options={genderTypes}
											label="الجنس"
											placeholder="الجنس"
										/>
									)}
								</Field>
							</div>
							<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
								<Field name="jobTitle">
									{({ ComboboxField }) => (
										<ComboboxField
											placeholder="المهنة"
											label="المهنة"
											options={jobTitleOptions}
											disabled={!genderSelected}
										/>
									)}
								</Field>
								<Field name="materialStatus">
									{({ SelectField }) => (
										<SelectField
											options={materialStatusTypes}
											label="الحالة الاجتماعية"
											placeholder="الحالة الاجتماعية"
											disabled={!genderSelected}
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
							<div className="flex justify-between">
								<NextButton disabled={status.submitting}>التالي</NextButton>
								<Button type="button" variant="outline">
									الغاء
								</Button>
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
