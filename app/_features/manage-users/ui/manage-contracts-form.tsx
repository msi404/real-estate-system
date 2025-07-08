import { FieldContainer } from '@/shared/kit'
import { withForm } from '@/shared/models'
import { Card } from '@/shared/ui'
export const ManageContractsForm = withForm({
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
				className="flex flex-col gap-6 overflow-x-hidden overflow-y-auto"
				onSubmit={(e) => {
					e.preventDefault()
					e.stopPropagation()
					onSubmit()
				}}
			>
				<h1 className="font-bold text-xl">{title}</h1>
				<Form>
					<Card className="grid gap-4 shadow-none">
						<FieldContainer>
							<Field name="firstName">
								{({ SwitchField }) => (
									<SwitchField
										label="عرض احصائيات البيع"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="middleName">
								{({ SwitchField }) => (
									<SwitchField
										label="عرض العقود"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="thirdName">
								{({ SwitchField }) => (
									<SwitchField
										label="عرض معلومات العقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="fourthName">
								{({ SwitchField }) => (
									<SwitchField
										label="انشاء عقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="fourthName">
								{({ SwitchField }) => (
									<SwitchField
										label="تعديل عقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="fourthName">
								{({ SwitchField }) => (
									<SwitchField
										label="اضافة نسخة موقعة من العقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="fourthName">
								{({ SwitchField }) => (
									<SwitchField
										label="تعديل حالة عقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="fourthName">
								{({ SwitchField }) => (
									<SwitchField
										label="اضافة دفعة لعقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="fourthName">
								{({ SwitchField }) => (
									<SwitchField
										label="تعديل دفعة عقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="fourthName">
								{({ SwitchField }) => (
									<SwitchField
										label="رفع مرفقات عقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer>
							<Field name="fourthName">
								{({ SwitchField }) => (
									<SwitchField
										label="تحديث الوحدة في عقد"
										disabled={state.isSubmitting}
									/>
								)}
							</Field>
						</FieldContainer>
						<FieldContainer lastItem>
							<Field name="fourthName">
								{({ SwitchField }) => (
									<SwitchField
										label="تعديل العقد"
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
