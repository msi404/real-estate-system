'use client'
import { formOptions } from '@tanstack/react-form'
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'sonner'

import type { PutApiUserByIdPermissionsApiArg } from '@/shared/api'
import { usePutApiUserByIdPermissionsMutation } from '@/shared/api/enhanced'
import { useAppForm } from '@/shared/models'

export const useUpdateUserPermissions = (
	item: PutApiUserByIdPermissionsApiArg,
	setIsDialogOpen: Dispatch<SetStateAction<boolean>>
) => {
	const [updateUserPermissions, { isLoading: isLoadingUpdate }] =
		usePutApiUserByIdPermissionsMutation()

	const formOpt = formOptions({
		defaultValues: {
			firstName: false,
			middleName: false,
			thirdName: false,
			fourthName: false
		},
		onSubmit: async ({ value, formApi }) => {
			try {
				await updateUserPermissions({
					id: item.id!,
					updateUserPermissionsForm: value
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
