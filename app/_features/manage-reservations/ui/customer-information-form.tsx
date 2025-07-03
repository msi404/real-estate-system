import type { AnyFormApi } from '@tanstack/react-form'

import { useCustomerInformation } from '@/features/manage-reservations/models'
import { withForm } from '@/shared/models'

export const CustomerInformationForm = ({ form }: { form: AnyFormApi }) => {
	const { formOpts } = useCustomerInformation()

	const Form = withForm({
		...formOpts,
		render: ({ form }) => {
			const { handleSubmit: onSubmit, AppForm: Form, AppField: Field } = form

			return (
				<form
					className="flex flex-col gap-6"
					onSubmit={(e) => {
						e.preventDefault()
						e.stopPropagation()
						onSubmit()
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
										<TextField
											label="الاسم الاوسط"
											placeholder="الاسم الاوسط"
										/>
									)}
								</Field>
							</div>
						</div>
					</Form>
				</form>
			)
		}
	})

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	return <Form form={form as any} />
}
