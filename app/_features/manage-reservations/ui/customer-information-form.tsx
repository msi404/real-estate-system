import type { OnNext } from '@formity/react'
import { formOptions } from '@tanstack/react-form'
import type { FC } from 'react'

import {
	type CustomerInformationDto,
	CustomerInformationSchema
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
	defaultValues: CustomerInformationDto
	onNext: OnNext
	disabled?: boolean
}> = ({ defaultValues, onNext, disabled = false }) => {
	const formOpt = formOptions({
		defaultValues,
		onSubmit: () => onNext(store.state.values),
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
		<form
			className="flex flex-col gap-6"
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
								<TextField label="الاسم الاوسط" placeholder="الاسم الاوسط" />
							)}
						</Field>
					</div>
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<Field name="thirdName">
							{({ TextField }) => (
								<TextField placeholder="الاسم الثالث" label="الاسم الثالث" />
							)}
						</Field>
						<Field name="fourthName">
							{({ TextField }) => (
								<TextField placeholder="الاسم الرابع" label="الاسم الرابع" />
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
	)
}
