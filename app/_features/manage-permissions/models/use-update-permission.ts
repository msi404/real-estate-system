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
