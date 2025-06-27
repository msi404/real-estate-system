'use client'
import type { ComponentProps, FC } from 'react'

import { useFormContext } from '@/shared/models'
import { Button } from '@/shared/ui'

export const SubscribeButton: FC<
	{
		label: string
	} & ComponentProps<'button'>
> = ({ label, ...props }) => {
	const form = useFormContext()
	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<Button
					{...props}
					size="lg"
					className="w-full"
					type="submit"
					disabled={isSubmitting}
				>
					{label}
				</Button>
			)}
		</form.Subscribe>
	)
}
