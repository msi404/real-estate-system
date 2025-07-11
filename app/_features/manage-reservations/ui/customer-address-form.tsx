import { formOptions } from '@tanstack/react-form'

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
	}
})

export const CustomerAddressForm = withForm({
	...formOpts,
	render: function Render({ form }) {
		return (
			<form.AppForm>
				<div className="grid gap-4">
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<form.AppField name="govId">
							{({ TextField }) => (
								<TextField placeholder="المحافظة" label="المحافظة" />
							)}
						</form.AppField>
						<form.AppField name="zone">
							{({ TextField }) => (
								<TextField label="المحلة" placeholder="المحلة" />
							)}
						</form.AppField>
					</div>
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<form.AppField name="street">
							{({ TextField }) => (
								<TextField placeholder="الزقاق" label="الزقاق" />
							)}
						</form.AppField>
						<form.AppField name="propertyNumber">
							{({ TextField }) => (
								<TextField placeholder="الدار" label="الدار" />
							)}
						</form.AppField>
					</div>
				</div>
			</form.AppForm>
		)
	}
})
