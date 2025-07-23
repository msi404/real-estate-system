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
			className="flex flex-col gap-6"
			onSubmit={(e) => {
				e.preventDefault()
				e.stopPropagation()
				void onSubmit()
			}}
		>
			<div className="flex flex-col items-center gap-2 text-center">
				<h1 className="text-2xl font-bold">تسجيل الدخول الى النظام</h1>
				<p className="text-muted-foreground text-sm text-balance">
					ادخل البريد الالكتروني وكلمة المرور للدخول
				</p>
			</div>
			<Form>
				<div className="grid gap-6">
					<Field name="username">
						{({ TextField }) => (
							<TextField
								data-test="username"
								placeholder="example@mail.com"
								disabled={isLoading}
								label="البريد الالكتروني"
							/>
						)}
					</Field>
					<Field name="password">
						{({ SecureField }) => (
							<SecureField
								data-test="password"
								placeholder="********"
								disabled={isLoading}
								label="كلمة المرور"
							/>
						)}
					</Field>
					<Submit className="w-full" label="تسجيل الدخول" />
				</div>
			</Form>
		</form>
	)
}
