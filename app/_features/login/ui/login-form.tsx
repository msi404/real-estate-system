'use client'
import type { FC } from 'react'

import { useLoginUser } from '@/features/login/models'

export const LoginForm: FC = () => {
	const {
		form: {
			handleSubmit: onSubmit,
			AppForm: Form,
			AppField: Field,
			SubscribeButton: Submit
		},
		isLoading
	} = useLoginUser()

	return (
		<form
			className="space-y-6"
			onSubmit={(e) => {
				e.preventDefault()
				e.stopPropagation()
				void onSubmit()
			}}
		>
			<Form>
				<Field name="username">
					{({ Field: TextField }) => (
						<TextField
							placeholder="example@mail.com"
							disabled={isLoading}
							label="البريد الالكتروني"
						/>
					)}
				</Field>
				<Field name="password">
					{({ Field: SecureField }) => (
						<SecureField
							type="password"
							placeholder="********"
							disabled={isLoading}
							label="كلمة المرور"
						/>
					)}
				</Field>
				<Submit label="تسجيل الدخول" />
			</Form>
		</form>
	)
}
