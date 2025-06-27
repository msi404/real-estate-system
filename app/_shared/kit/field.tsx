'use client'
import { For, Show } from '@kudojs/toolbox'
import type { FC, InputHTMLAttributes } from 'react'

import { useFieldContext } from '@/shared/models'
import { Input, Label } from '@/shared/ui'

export const Field: FC<
	{ label: string } & InputHTMLAttributes<HTMLInputElement>
> = ({ label, ...props }) => {
	const field = useFieldContext<string>()

	return (
		<Label className="flex flex-col items-start gap-3">
			<div>{label}</div>
			<Input
				{...props}
				value={field.state.value}
				onChange={(e) => field.handleChange(e.target.value)}
			/>
			<Show when={!field.state.meta.isValid}>
				<For each={field.state.meta.errors}>
					{(error) => <p className="text-destructive">{error.message}</p>}
				</For>
			</Show>
		</Label>
	)
}
