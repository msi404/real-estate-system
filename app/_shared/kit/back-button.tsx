'use client'
import type { ComponentPropsWithoutRef, FC } from 'react'

import { useFormContext } from '@/shared/models'
import { Button } from '@/shared/ui'

interface BackButtonProps extends ComponentPropsWithoutRef<'button'> {
	onBack: (values: object) => void
}

export const BackButton: FC<BackButtonProps> = ({ onBack, ...props }) => {
	const form = useFormContext()
	return (
		<form.Subscribe selector={(state) => state.values}>
			{(values) => (
				<Button
					variant="outline"
					{...props}
					size="lg"
					type="button"
					onClick={() => onBack(values)}
				/>
			)}
		</form.Subscribe>
	)
}
