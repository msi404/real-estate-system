import { formOptions } from '@tanstack/react-form'

import { type CustomerAndAddressAndIdentityAndResidenceDto } from '@/features/manage-reservations/models'
import { withForm } from '@/shared/models'

const formOpts = formOptions({
	defaultValues: {
		govId: '',
		zone: '',
		street: '',
		propertyNumber: '',
		familyNumber: '',
		identityNumber: '',
		residenceNumber: '',
		residenceFormNumber: '',
		residenceAddress: ''
	} as CustomerAndAddressAndIdentityAndResidenceDto
})

export const CustomerIdentityForm = withForm({
	...formOpts,
	render: function Render({ form }) {
		return (
			<form.AppForm>
				<div className="grid gap-4">
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<form.AppField name="familyNumber">
							{({ TextField }) => (
								<TextField placeholder="رقم العائلة" label="رقم العائلة" />
							)}
						</form.AppField>
						<form.AppField name="identityNumber">
							{({ TextField }) => (
								<TextField label="رقم الهوية" placeholder="رقم الهوية" />
							)}
						</form.AppField>
					</div>
				</div>
			</form.AppForm>
		)
	}
})
