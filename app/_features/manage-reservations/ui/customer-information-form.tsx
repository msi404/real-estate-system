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
export const CustomerInformationForm: FC<{
	defaultValues: CustomerInformationDto
	onNext: OnNext
	disabled?: boolean
}> = ({ defaultValues, onNext, disabled = false }) => {
	const formOpt = formOptions({
		defaultValues,
		onSubmit: onNext,
		validators: {
			onSubmit: CustomerInformationSchema
		}
	})

	const {
		handleSubmit,
		AppForm: Form,
		AppField: Field
	} = useAppForm({
		...formOpt
	})

	return (
		<form
			className="flex flex-col gap-6"
			inert={disabled}
			onSubmit={(e) => {
				e.preventDefault()
				e.stopPropagation()
				handleSubmit(onNext)
			}}
		>
			<Form>
				<div className="grid gap-4">
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<Field name="firstName">
							{({ Field: TextField }) => (
								<TextField placeholder="الاسم الاول" label="الاسم الاول" />
							)}
						</Field>
						<Field name="middleName">
							{({ Field: TextField }) => (
								<TextField label="الاسم الاوسط" placeholder="الاسم الاوسط" />
							)}
						</Field>
					</div>
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<Field name="thirdName">
							{({ Field: TextField }) => (
								<TextField placeholder="اسم الجد" label="اسم الجد" />
							)}
						</Field>
						<Field name="fourthName">
							{({ Field: TextField }) => (
								<TextField placeholder="اسم العائلة" label="اسم العائلة" />
							)}
						</Field>
					</div>
					<DialogFooter className="my-4">
						<div className="flex justify-between w-full">
							<DialogClose>
								<Button type="button" variant="outline">
									الغاء
								</Button>
							</DialogClose>
							<NextButton>التالي</NextButton>
						</div>
					</DialogFooter>
				</div>
			</Form>
		</form>
	)
}
