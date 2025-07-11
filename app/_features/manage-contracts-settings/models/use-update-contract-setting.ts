/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
'use client'
import { formOptions } from '@tanstack/react-form'
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'sonner'

import {
	ContractSettingSchema,
	type UpdateContractSettingCommandWithId
} from '@/features/manage-contracts-settings/models'
import { usePatchApiContractsettingsByIdMutation } from '@/shared/api/enhanced'
import { useAppForm } from '@/shared/models'

export const useUpdateContractSetting = (
	item: UpdateContractSettingCommandWithId,
	setIsDialogOpen: Dispatch<SetStateAction<boolean>>
) => {
	const [updateContractSetting, { isLoading: isLoadingUpdate }] =
		usePatchApiContractsettingsByIdMutation()

	const formOpt = formOptions({
		defaultValues: {
			name: item.name ?? '',
			paymentType: item.paymentType ?? 2,
			downPayment: item.downPayment ?? '',
			downPaymentType: item.downPaymentType ?? '1',
			pricePerMeter: item.pricePerMeter ?? '',
			managementAmount: item.managementAmount ?? ''
		},
		onSubmit: async ({ value, formApi }) => {
			try {
				await updateContractSetting({
					id: item.id!,
					updateContractSettingCommand: value
				}).unwrap()
				formApi.reset()
				toast.success('تم تعديل اعداد عقد')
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
			onSubmit: ContractSettingSchema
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
