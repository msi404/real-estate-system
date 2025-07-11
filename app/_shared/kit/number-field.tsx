'use client'
import { For, Show } from '@kudojs/toolbox'
import type { FC, InputHTMLAttributes } from 'react'

import { cn } from '@/shared/lib'
import { useFieldContext } from '@/shared/models'
import { Input, Label } from '@/shared/ui'

export const NumberField: FC<
	{ label: string; className?: string } & InputHTMLAttributes<HTMLInputElement>
> = ({ label, className, ...props }) => {
	const field = useFieldContext<number | undefined>()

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
				type="number"
				value={field.state.value ?? ''}
				onChange={(e) => {
					field.handleChange(parseInt(e.target.value))
				}}
			/>
			<Show when={!field.state.meta.isValid}>
				<For each={field.state.meta.errors}>
					{(error) => <p className="text-destructive">{error.message}</p>}
				</For>
			</Show>
		</Label>
	)
}
