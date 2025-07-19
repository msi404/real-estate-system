/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
'use client'
import { formOptions } from '@tanstack/react-form'
import { toast } from 'sonner'

import { LoginDto, LoginSchema } from '@/features/login/models'
import { usePostApiAuthMutation } from '@/shared/api'
import { useAppForm } from '@/shared/models'

export const useLoginUser = () => {
	const [loginUser, { isLoading }] = usePostApiAuthMutation()

	const formOpts = formOptions({
		defaultValues: {
			username: '',
			password: '',
			customerPhoneNumber: ''
		} as LoginDto,
		onSubmit: async ({ value, formApi }) => {
			try {
				await loginUser({ loginUserCommand: value }).unwrap()
				formApi.reset()
				toast.success('تم تسجيل الدخول بنجاح.')
			} catch (error: unknown) {
				if (error.status === 'FETCH_ERROR') {
					toast.error(error?.error)
				} else {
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
