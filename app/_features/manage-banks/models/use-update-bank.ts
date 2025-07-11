/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
'use client'
import { formOptions } from '@tanstack/react-form'
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'sonner'

import {
	BankSchema,
	type UpdateBankFormWithId
} from '@/features/manage-banks/models'
import { usePatchApiBanksByIdMutation } from '@/shared/api/enhanced'
import { useAppForm } from '@/shared/models'

export const useUpdateBank = (
	item: UpdateBankFormWithId,
	setIsDialogOpen: Dispatch<SetStateAction<boolean>>
) => {
	const [updateBank, { isLoading: isLoadingUpdate }] =
		usePatchApiBanksByIdMutation()

	const formOpt = formOptions({
		defaultValues: {
			name: item.name ?? '',
			accountNumber: item.accountName ?? '',
			accountName: item.accountName ?? ''
		},
		onSubmit: async ({ value, formApi }) => {
			try {
				await updateBank({
					id: item.id!,
					updateBankForm: value
				}).unwrap()
				formApi.reset()
				toast.success('تم تعديل مصرف')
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
			onSubmit: BankSchema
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
