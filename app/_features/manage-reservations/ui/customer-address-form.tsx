import type { OnBack, OnNext } from '@formity/react'
import { formOptions } from '@tanstack/react-form'
import type { FC } from 'react'

import {
	type CustomerAddressDto,
	CustomerAddressSchema
} from '@/features/manage-reservations/models'
import { BackButton, NextButton } from '@/shared/kit'
import { useAppForm } from '@/shared/models'
export const CustomerAddressForm: FC<{
	defaultValues: CustomerAddressDto
	onNext: OnNext
	onBack: OnBack
	disabled?: boolean
}> = ({ defaultValues, onNext, onBack, disabled = false }) => {
	const formOpt = formOptions({
		defaultValues,
		onSubmit: () => onNext(store.state.values),
		validators: {
			onSubmit: CustomerAddressSchema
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
						<Field name="govId">
							{({ Field: TextField }) => (
								<TextField placeholder="المحافظة" label="المحافظة" />
							)}
						</Field>
						<Field name="zone">
							{({ Field: TextField }) => (
								<TextField label="المحلة" placeholder="المحلة" />
							)}
						</Field>
					</div>
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<Field name="street">
							{({ Field: TextField }) => (
								<TextField placeholder="الزقاق" label="الزقاق" />
							)}
						</Field>
						<Field name="propertyNumber">
							{({ Field: TextField }) => (
								<TextField placeholder="الدار" label="الدار" />
							)}
						</Field>
					</div>
					<div className="flex my-4 justify-between">
						<BackButton onBack={() => onBack(store.state.values)}>
							رجوع
						</BackButton>
						<NextButton disabled={disabled}>التالي</NextButton>
					</div>
				</div>
			</Form>
		</form>
	)
}
