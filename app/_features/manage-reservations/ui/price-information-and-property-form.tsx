import type { OnBack, OnNext } from '@formity/react'
import { formOptions } from '@tanstack/react-form'
import type { FC } from 'react'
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
	status: FormityStatus
	defaultValues: PriceInformationAndPropertyDto
	onNext: OnNext
	onBack: OnBack

	disabled?: boolean
}> = ({ defaultValues, onNext, onBack, disabled = false }) => {
	const formOpt = formOptions({
		defaultValues,
		onSubmit: () => onNext(form.store.state.values),
		validators: {
			onSubmit: PriceInformationAndPropertySchema
		}
	})

	const form = useAppForm({
		...formOpt
	})
	return (
		<form
			className="flex flex-col gap-6"
			inert={disabled}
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
						<NextButton disabled={disabled}>التالي</NextButton>
						<BackButton onBack={onBack}>رجوع</BackButton>
					</div>
				</div>
			</form.AppForm>
		</form>
	)
}
