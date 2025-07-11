/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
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
				console.error(error)
				if (error.status === 'FETCH_ERROR') {
					toast.error(error?.error)
				} else {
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
