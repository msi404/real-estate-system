'use client'
import { formOptions } from '@tanstack/react-form'
import { toast } from 'sonner'

import { LoginSchema } from '@/features/login/models'
import { usePostApiAuthMutation } from '@/shared/api'
import { useAppForm } from '@/shared/models'

export const useLoginUser = () => {
	const [loginUser, { isLoading }] = usePostApiAuthMutation()

	const formOpts = formOptions({
		defaultValues: {
			username: '',
			password: '',
			customerPhoneNumber: ''
		},
		onSubmit: async ({ value, formApi }) => {
			try {
				await loginUser({ loginUserCommand: value }).unwrap()
				formApi.reset()
				toast.success('تم تسجيل الدخول بنجاح.')
			} catch (error: unknown) {
				// eslint-disable-next-line @typescript-eslint/ban-ts-comment
				//@ts-expect-error
				if (error.status === 'FETCH_ERROR') {
					// eslint-disable-next-line @typescript-eslint/ban-ts-comment
					//@ts-expect-error
					toast.error(error?.error)
				} else {
					// eslint-disable-next-line @typescript-eslint/ban-ts-comment
					//@ts-expect-error
					toast.error(error?.data.message)
				}
			}
		},
		validators: {
			onSubmit: LoginSchema
		}
	})

	const form = useAppForm({
		...formOpts
	})

	return {
		isLoading,
		form
	}
}
