'use client'
import { For, Show } from '@kudojs/toolbox'
import type { FC } from 'react'

import { cn } from '@/shared/lib'
import { useFieldContext } from '@/shared/models'
import {
	Label,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@/shared/ui'

export const SelectField: FC<{
	placeholder: string
	label: string
	className?: string
	disabled?: boolean
	options: { value: string | number; label: string }[]
}> = ({ placeholder, label, className, disabled, options }) => {
	const field = useFieldContext<string | number>()

	const handleValueChange = (value: string) => {
		const option = options.find((opt) => String(opt.value) === value)
		if (option) {
			field.handleChange(
				typeof option.value === 'number' ? Number(value) : value
			)
		} else {
			field.handleChange(value)
		}
	}

	return (
		<Label
			className={cn(
				!field.state.meta.isValid ? 'text-destructive' : undefined,
				'grid gap-4 w-full'
			)}
		>
			<div>{label}</div>
			<Select
				onValueChange={handleValueChange}
				defaultValue={String(field.state.value)}
				disabled={disabled}
			>
				<SelectTrigger
					className={cn(
						!field.state.meta.isValid
							? 'border-destructive bg-destructive/10'
							: undefined,
						'w-full',
						className
					)}
				>
					<SelectValue placeholder={placeholder} />
				</SelectTrigger>
				<SelectContent position="popper">
					<For each={options}>
						{(item) => (
							<SelectItem value={String(item.value)}>{item.label}</SelectItem>
						)}
					</For>
				</SelectContent>
				<Show when={!field.state.meta.isValid}>
					<For each={field.state.meta.errors}>
						{(error) => <p className="text-destructive">{error.message}</p>}
					</For>
				</Show>
			</Select>
		</Label>
	)
}
