import type { OnBack, OnNext } from '@formity/react'
import { formOptions } from '@tanstack/react-form'
import type { FC } from 'react'

import {
	type CustomerResidenceDto,
	CustomerResidenceSchema
} from '@/features/manage-reservations/models'
import { BackButton, NextButton } from '@/shared/kit'
import { useAppForm } from '@/shared/models'

export const CustomerResidenceForm: FC<{
	defaultValues: CustomerResidenceDto
	onNext: OnNext
	onBack: OnBack

	disabled?: boolean
}> = ({ defaultValues, onNext, onBack, disabled = false }) => {
	const formOpt = formOptions({
		defaultValues,
		onSubmit: () => onNext(store.state.values),
		validators: {
			onSubmit: CustomerResidenceSchema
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
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<Field name="residenceNumber">
							{({ Field: TextField }) => (
								<TextField placeholder="رقم الاقامة" label="رقم الاقامة" />
							)}
						</Field>
						<Field name="residenceFormNumber">
							{({ Field: TextField }) => (
								<TextField
									label="رقم استمارة الاقامة"
									placeholder="رقم استمارة الاقامة"
								/>
							)}
						</Field>
					</div>
					<div className="flex-col flex items-start md:flex-row">
						<Field name="residenceAddress">
							{({ Field: TextField }) => (
								<TextField label="عنوان الاقامة" placeholder="عنوان الاقامة" />
							)}
						</Field>
					</div>
					<div className="flex my-4 justify-between">
						<NextButton disabled={disabled}>التالي</NextButton>
						<BackButton onBack={onBack}>رجوع</BackButton>
					</div>
				</div>
			</Form>
		</form>
	)
}
