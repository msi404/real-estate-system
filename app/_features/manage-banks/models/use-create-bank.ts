/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
'use client'
import { formOptions } from '@tanstack/react-form'
import { useState } from 'react'
import { toast } from 'sonner'

import { BankSchema } from '@/features/manage-banks/models'
import { usePostApiBanksMutation } from '@/shared/api/enhanced'
import { useAppForm } from '@/shared/models'

export const useCreateBank = () => {
	const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)
	const [createBank, { isLoading }] = usePostApiBanksMutation()

	const formOpt = formOptions({
		defaultValues: {
			name: '',
			accountNumber: '',
			accountName: ''
		},
		onSubmit: async ({ value, formApi }) => {
			try {
				await createBank({
					createBankForm: value
				}).unwrap()
				formApi.reset()
				toast.success('تم انشاء مصرف جديد')
			} catch (error: unknown) {
				console.error(error)
				console.log(value)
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
		isLoading,
		isDialogOpen,
		setIsDialogOpen,
		form
	}
}
