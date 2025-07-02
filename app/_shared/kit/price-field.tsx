'use client'
import { For, Show } from '@kudojs/toolbox'
import type { FC, InputHTMLAttributes } from 'react'
import { useEffect, useState } from 'react'

import { cn } from '@/shared/lib'
import { useFieldContext } from '@/shared/models'
import { Input, Label } from '@/shared/ui'

export const PriceField: FC<
	{ label: string; className?: string } & InputHTMLAttributes<HTMLInputElement>
> = ({ label, className, ...props }) => {
	const field = useFieldContext<number | undefined>()
	const [numberValue, setNumberValue] = useState<number | null>(null)

	useEffect(() => {
		if (typeof field.state.value === 'number') {
			setNumberValue(field.state.value)
		} else {
			setNumberValue(null)
		}
	}, [field.state.value])

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const raw = e.target.value.replace(/,/g, '')
		const num = parseFloat(raw)
		if (!isNaN(num)) {
			setNumberValue(num)
			field.handleChange(num)
		} else {
			setNumberValue(null)
		}
	}

	const formatDisplay = (value: number | null) => {
		if (value === null) return ''
		return value.toLocaleString('en-US')
	}

	return (
		<Label
			className={cn(
				!field.state.meta.isValid ? 'text-destructive' : undefined,
				'grid gap-4 w-full'
			)}
		>
			<div>{label}</div>
			<Input
				className={cn(
					!field.state.meta.isValid
						? 'border-destructive bg-destructive/10'
						: undefined,
					'flex flex-col items-start gap-3',
					className
				)}
				{...props}
				type="text"
				value={formatDisplay(numberValue)}
				inputMode="numeric"
				onChange={handleChange}
			/>
			<Show when={!field.state.meta.isValid}>
				<For each={field.state.meta.errors}>
					{(error) => <p className="text-destructive">{error.message}</p>}
				</For>
			</Show>
		</Label>
	)
}
