'use client'
import { formOptions } from '@tanstack/react-form'
import { useState } from 'react'
import { toast } from 'sonner'

import { usePostApiContractsettingsMutation } from '@/app/_shared/api/enhanced/apiEnhance'
import { ContractSettingSchema } from '@/features/manage-contracts-settings/models'
import { useAppForm } from '@/shared/models'

export const useCreateContractSetting = () => {
	const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)
	const [createContractSetting, { isLoading }] =
		usePostApiContractsettingsMutation()

	const formOpt = formOptions({
		defaultValues: {
			name: '',
			paymentType: '',
			downPayment: '',
			downPaymentType: '',
			pricePerMeter: '',
			managementAmount: ''
		},
		onSubmit: async ({ value, formApi }) => {
			try {
				await createContractSetting({
					createContractSettingCommand: value
				}).unwrap()
				formApi.reset()
				toast.success('تم انشاء اعداد عقد جديد')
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
		isLoading,
		isDialogOpen,
		setIsDialogOpen,
		form
	}
}
