'use client'
import { formOptions } from '@tanstack/react-form'
import { toast } from 'sonner'
import { parse, ValiError } from 'valibot'

import { type LoginDto, LoginSchema } from '@/features/login/models'
import { usePostApiAuthLoginMutation } from '@/shared/api'
import { useAppForm } from '@/shared/models/use-form'

export const useLoginUser = () => {
	const [loginUser, { isLoading }] = usePostApiAuthLoginMutation()

	const formOpts = formOptions({
		defaultValues: {
			username: '',
			password: '',
			customerPhoneNumber: ''
		},
		onSubmit: async ({ value, formApi }) => {
			try {
				await loginUser(value).unwrap()
				toast.success('تم تسجيل الدخول بنجاح.')
				formApi.reset()
			} catch (error: unknown) {
				// eslint-disable-next-line @typescript-eslint/ban-ts-comment
				//@ts-expect-error
				toast.error(error?.data.message)
			}
		},
		validators: {
			onSubmit: ({ value }: { value: LoginDto }) => {
				try {
					parse(LoginSchema, value)
					return undefined
				} catch (error) {
					if (error instanceof ValiError) {
						toast.error(error.message)
						return error
					}
				}
			}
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
