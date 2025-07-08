import { FieldContainer } from '@/shared/kit'
import { withForm } from '@/shared/models'
import { Card } from '@/shared/ui'
export const ManageTemplatesForm = withForm({
	defaultValues: {
		firstName: false,
		middleName: false,
		thirdName: false,
		fourthName: false
	},
	props: {
		title: 'Child Form'
	},

	render: function Render({
		form: { AppField: Field, AppForm: Form, handleSubmit: onSubmit, state },
		title
	}) {
		return (
			<form
				className="flex flex-col gap-6"
				onSubmit={(e) => {
					e.preventDefault()
					e.stopPropagation()
					onSubmit()
				}}
			>
				<h1 className="font-bold text-xl">{title}</h1>
				<Form>
					<Card className="grid gap-4 shadow-none overflow-hidden">
						<FieldContainer>
							<Field name="firstName">
								{({ SwitchField }) => (
									<SwitchField
										label="انشاء قالب عقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="middleName">
								{({ SwitchField }) => (
									<SwitchField
										label="عرض قوالب العقود"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="thirdName">
								{({ SwitchField }) => (
									<SwitchField
										label="تحديث قالب عقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer lastItem>
							<Field name="fourthName">
								{({ SwitchField }) => (
									<SwitchField
										label="عرض قالب عقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
					</Card>
				</Form>
			</form>
		)
	}
})
