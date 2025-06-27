'use client'
import type { FC } from 'react'

import { useFieldContext } from '@/shared/models'
import { Input, Label } from '@/shared/ui'

export const TextField: FC<{ label: string }> = ({ label }) => {
	const field = useFieldContext<string>()

	return (
		<Label className="flex flex-col items-start gap-3">
			<div>{label}</div>
			<Input
				placeholder={label}
				value={field.state.value}
				onChange={(e) => field.handleChange(e.target.value)}
			/>
		</Label>
	)
}
