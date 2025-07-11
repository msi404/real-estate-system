/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
'use client'
import { formOptions } from '@tanstack/react-form'
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'sonner'

import {
	PermissionSchema,
	type UpdatePermissionFormWithId
} from '@/features/manage-permissions/models'
import { usePatchApiPermissionByIdMutation } from '@/shared/api/enhanced'
import { useAppForm } from '@/shared/models'

export const useUpdatePermission = (
	item: UpdatePermissionFormWithId,
	setIsDialogOpen: Dispatch<SetStateAction<boolean>>
) => {
	const [updatePermission, { isLoading: isLoadingUpdate }] =
		usePatchApiPermissionByIdMutation()

	const formOpt = formOptions({
		defaultValues: {
			userDefinedName: item.userDefinedName ?? ''
		},
		onSubmit: async ({ value, formApi }) => {
			try {
				await updatePermission({
					id: item.id!,
					updatePermissionForm: value
				}).unwrap()
				formApi.reset()
				toast.success('تم تعديل الوصول')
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
			onSubmit: PermissionSchema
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
