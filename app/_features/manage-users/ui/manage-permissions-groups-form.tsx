import { FieldContainer } from '@/shared/kit'
import { withForm } from '@/shared/models'
import { Card } from '@/shared/ui'
export const ManagePermissionsGroupsForm = withForm({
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
										label="عرض مجاميع الصلاحيات"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="middleName">
								{({ SwitchField }) => (
									<SwitchField
										label="عرض مجموعة صلاحيات"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="middleName">
								{({ SwitchField }) => (
									<SwitchField
										label="انشاء مجموعة صلاحيات"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="middleName">
								{({ SwitchField }) => (
									<SwitchField
										label="تعديل مجموعة صلاحيات"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="middleName">
								{({ SwitchField }) => (
									<SwitchField
										label="حذف مجموعة صلاحيات"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer lastItem>
							<Field name="middleName">
								{({ SwitchField }) => (
									<SwitchField
										label="تعديل صلاحيات مجموعة"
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
