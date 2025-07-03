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
				console.log(error)
				console.log(value)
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
