'use client'

import { For, Show } from '@kudojs/toolbox'
import type { FC } from 'react'

import { cn } from '@/shared/lib'
import { useFieldContext } from '@/shared/models'
import { Label, Switch } from '@/shared/ui'

export const SwitchField: FC<{
	label: string
	disabled?: boolean
	className?: string
}> = ({ label, className, disabled }) => {
	const field = useFieldContext<boolean>()

	return (
		<div className={cn('space-y-2', className)}>
			<Label
				htmlFor={field.name}
				className={cn(
					'flex items-center justify-between w-full',
					!field.state.meta.isValid && 'text-destructive'
				)}
			>
				<span>{label}</span>
				<Switch
					id={field.name}
					checked={field.state.value}
					onCheckedChange={field.handleChange}
					disabled={disabled}
				/>
			</Label>
			<Show when={!field.state.meta.isValid}>
				<For each={field.state.meta.errors}>
					{(error) => (
						<p className="text-sm text-destructive">{error.message}</p>
					)}
				</For>
			</Show>
		</div>
	)
}
