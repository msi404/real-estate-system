'use client'
import { formOptions } from '@tanstack/react-form'
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'sonner'

import {
	type UpdateUserFormWithId,
	UpdateUserSchema
} from '@/features/manage-users/models'
import { usePatchApiUserByIdMutation } from '@/shared/api/enhanced'
import { useAppForm } from '@/shared/models'

export const useUpdateUser = (
	item: UpdateUserFormWithId,
	setIsDialogOpen: Dispatch<SetStateAction<boolean>>
) => {
	const [updateUser, { isLoading: isLoadingUpdate }] =
		usePatchApiUserByIdMutation()

	const formOpt = formOptions({
		defaultValues: {
			firstName: item.firstName ?? '',
			middleName: item.middleName ?? '',
			lastName: item.lastName ?? '',
			phoneNumber: item.phoneNumber ?? '',
			password: item.password ?? ''
		},
		onSubmit: async ({ value, formApi }) => {
			try {
				await updateUser({
					id: item.id!,
					updateUserForm: value
				}).unwrap()
				formApi.reset()
				toast.success('تم تعديل المستخدم')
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
			onSubmit: UpdateUserSchema
		}
	})

	const form = useAppForm({
		...formOpt
	})

	return {
		isLoadingUpdate,
		form
	}
}
