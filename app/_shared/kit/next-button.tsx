'use client'
import type { ComponentPropsWithoutRef, FC, ReactNode } from 'react'

import { useFormContext } from '@/shared/models'
import { Button } from '@/shared/ui'

export const NextButton: FC<
	{
		children: ReactNode
	} & ComponentPropsWithoutRef<'button'>
> = ({ children, ...props }) => {
	const form = useFormContext()
	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<Button {...props} size="lg" type="submit" disabled={isSubmitting}>
					{isSubmitting ? 'جاري الانشاء' : children}
				</Button>
			)}
		</form.Subscribe>
	)
}
