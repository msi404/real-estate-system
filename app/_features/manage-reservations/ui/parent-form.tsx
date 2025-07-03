import type { FC } from 'react'

import { useCustomerInformation } from '@/features/manage-reservations/models'
import { CustomerInformationForm } from '@/features/manage-reservations/ui'
import { useAppForm } from '@/shared/models'

export const ParentForm: FC = () => {
	const { formOpts } = useCustomerInformation()
	const form = useAppForm({
		...formOpts
	})

	return <CustomerInformationForm form={form} />
}
