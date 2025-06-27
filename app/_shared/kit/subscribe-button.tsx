'use client'
import type { FC } from 'react'

import { useFormContext } from '@/shared/models'
import { Button } from '@/shared/ui'

export const SubscribeButton: FC<{ label: string }> = ({ label }) => {
	const form = useFormContext()
	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<Button className="w-full" type="submit" disabled={isSubmitting}>
					{label}
				</Button>
			)}
		</form.Subscribe>
	)
}
