/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
'use client'
import { formOptions } from '@tanstack/react-form'
import { useState } from 'react'
import { toast } from 'sonner'

import { UserSchema } from '@/features/manage-users/models'
import { usePostApiUserMutation } from '@/shared/api/enhanced'
import { useAppForm } from '@/shared/models'

export const useCreateUser = () => {
	const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)
	const [createUser, { isLoading }] = usePostApiUserMutation()

	const formOpt = formOptions({
		defaultValues: {
			firstName: '',
			middleName: '',
			lastName: '',
			email: '',
			phoneNumber: '',
			password: '',
			role: ''
		},
		onSubmit: async ({ value, formApi }) => {
			try {
				await createUser({
					registerForm: value
				}).unwrap()
				formApi.reset()
				toast.success('تم انشاء مستخدم جديد')
			} catch (error: unknown) {
				console.error(error)
				if (error.status === 'FETCH_ERROR') {
					toast.error(error?.error)
				} else {
					toast.error(error?.data.message)
				}
			} finally {
				setIsDialogOpen(false)
			}
		},
		validators: {
			onSubmit: UserSchema
		}
	})

	const form = useAppForm({
		...formOpt
	})

	return {
		isLoading,
		isDialogOpen,
		setIsDialogOpen,
		form
	}
}
