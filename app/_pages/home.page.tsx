'use client'
import { formOptions } from '@tanstack/react-form'

import { useAppForm } from '@/app/_shared/models'

const formOpts = formOptions({
	defaultValues: {
		firstName: 'John',
		lastName: 'Doe'
	},
	onSubmit: (values) => {
		console.log(values)
	}
})

export const HomePage = () => {
	const form = useAppForm({
		...formOpts
	})
	return (
		<div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
			<main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
				<form onSubmit={form.handleSubmit}>
					<form.AppForm>
						<form.AppField name="firstName">
							{(field) => <field.TextField label="First Name" />}
						</form.AppField>
						<form.SubscribeButton label="Submit" />
					</form.AppForm>
				</form>
			</main>
		</div>
	)
}
