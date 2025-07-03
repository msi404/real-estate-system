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
	item: UpdateContractSettingCommandWithId & { id: number },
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
