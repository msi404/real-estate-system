'use client'
import type { FC } from 'react'

import { useLoginUser } from '@/features/login/models'

export const LoginForm: FC = () => {
	const { form } = useLoginUser()

	return (
		<form
			className="space-y-6"
			onSubmit={(e) => {
				e.preventDefault()
				form.handleSubmit()
			}}
		>
			<form.AppForm>
				<form.AppField name="username">
					{(field) => <field.TextField label="البريد الالكتروني" />}
				</form.AppField>
				<form.AppField name="password">
					{(field) => <field.SecureField label="كلمة المرور" />}
				</form.AppField>
				<form.SubscribeButton label="تسجيل الدخول" />
			</form.AppForm>
		</form>
	)
}
