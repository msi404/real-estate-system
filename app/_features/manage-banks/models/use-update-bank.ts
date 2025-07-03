'use client'
import { formOptions } from '@tanstack/react-form'
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'sonner'

import { BankSchema } from '@/features/manage-banks/models'
import { type UpdateBankForm } from '@/shared/api'
import { usePatchApiBanksByIdMutation } from '@/shared/api/enhanced'
import { useAppForm } from '@/shared/models'

export const useUpdateBank = (
	item: UpdateBankForm,
	setIsDialogOpen: Dispatch<SetStateAction<boolean>>
) => {
	const [updateContractSetting, { isLoading: isLoadingUpdate }] =
		usePatchApiBanksByIdMutation()

	const formOpt = formOptions({
		defaultValues: {
			name: item.name ?? '',
			accountNumber: item.accountName ?? '',
			accountName: item.accountName ?? ''
		},
		onSubmit: async ({ value, formApi }) => {
			try {
				await updateContractSetting({
					id: item.id!,
					updateBankForm: value
				}).unwrap()
				formApi.reset()
				toast.success('تم تعديل مصرف')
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
