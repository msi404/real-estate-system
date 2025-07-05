import type { OnBack, OnNext } from '@formity/react'
import { formOptions } from '@tanstack/react-form'
import type { FC } from 'react'

import {
	type BankInformationDto,
	BankInformationSchema
} from '@/features/manage-reservations/models'
import { BackButton, NextButton } from '@/shared/kit'
import { useAppForm } from '@/shared/models'
export const BankInformationForm: FC<{
	defaultValues: BankInformationDto
	onNext: OnNext
	onBack: OnBack
	disabled?: boolean
}> = ({ defaultValues, onNext, onBack, disabled = false }) => {
	const formOpt = formOptions({
		defaultValues,
		onSubmit: () => onNext(store.state.values),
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

	return (
		<form
			className="flex flex-col gap-6"
			inert={disabled}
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
							{({ Field: TextField }) => (
								<TextField placeholder="اختر المصرف" label="اختر المصرف" />
							)}
						</Field>
					</div>
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<Field name="accountName">
							{({ Field: TextField }) => (
								<TextField placeholder="اسم الحساب" label="اسم الحساب" />
							)}
						</Field>
						<Field name="accountNumber">
							{({ Field: TextField }) => (
								<TextField label="رقم الحساب" placeholder="رقم الحساب" />
							)}
						</Field>
					</div>
					<div className="flex my-4 justify-between">
						<BackButton onBack={onBack}>رجوع</BackButton>
						<NextButton disabled={disabled}>انشاء</NextButton>
					</div>
				</div>
			</Form>
		</form>
	)
}
