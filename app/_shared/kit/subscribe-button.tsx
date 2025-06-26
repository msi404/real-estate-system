'use client'
import type { FC } from 'react'

import { useFormContext } from '@/app/_shared/models'
import { Button } from '@/app/_shared/ui'

export const SubscribeButton: FC<{ label: string }> = ({ label }) => {
	const form = useFormContext()
	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<Button type="submit" disabled={isSubmitting}>
					{label}
				</Button>
			)}
		</form.Subscribe>
	)
}
