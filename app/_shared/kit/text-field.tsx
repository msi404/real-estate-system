'use client'
import type { FC } from 'react'

import { useFieldContext } from '@/app/_shared/models'
import { Input, Label } from '@/app/_shared/ui'

export const TextField: FC<{ label: string }> = ({ label }) => {
	const field = useFieldContext<string>()

	return (
		<Label>
			<div>{label}</div>
			<Input
				value={field.state.value}
				onChange={(e) => field.handleChange(e.target.value)}
			/>
		</Label>
	)
}
