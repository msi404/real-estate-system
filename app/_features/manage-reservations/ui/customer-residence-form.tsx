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

export const CustomerResidenceForm = withForm({
	...formOpts,
	render: function Render({ form }) {
		return (
			<form.AppForm>
				<div className="grid gap-4">
					<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
						<form.AppField name="residenceNumber">
							{({ Field: TextField }) => (
								<TextField placeholder="رقم الاقامة" label="رقم الاقامة" />
							)}
						</form.AppField>
						<form.AppField name="residenceFormNumber">
							{({ Field: TextField }) => (
								<TextField
									label="رقم استمارة الاقامة"
									placeholder="رقم استمارة الاقامة"
								/>
							)}
						</form.AppField>
					</div>
					<div className="flex-col flex items-start md:flex-row">
						<form.AppField name="residenceAddress">
							{({ Field: TextField }) => (
								<TextField label="عنوان الاقامة" placeholder="عنوان الاقامة" />
							)}
						</form.AppField>
					</div>
				</div>
			</form.AppForm>
		)
	}
})
