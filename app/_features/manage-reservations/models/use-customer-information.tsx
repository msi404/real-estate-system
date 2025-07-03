import { formOptions } from '@tanstack/react-form'

import { CustomerInformationSchema } from '@/features/manage-reservations/models'
export const useCustomerInformation = () => {
	const formOpts = formOptions({
		defaultValues: {
			firstName: '',
			middleName: ''
		},
		onSubmit: (value) => {
			console.log(value)
		},
		validators: {
			onSubmit: CustomerInformationSchema
		}
	})
	return {
		formOpts
	}
}
