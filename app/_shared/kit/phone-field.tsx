'use client'
import { For, Show } from '@kudojs/toolbox'
import { format, InputMask, unformat } from '@react-input/mask'
import type { FC, InputHTMLAttributes } from 'react'

import { cn } from '@/shared/lib'
import { useFieldContext } from '@/shared/models'
import { Label } from '@/shared/ui'

export const PhoneField: FC<
	{ label: string; className?: string } & InputHTMLAttributes<HTMLInputElement>
> = ({ label, className, ...props }) => {
	const field = useFieldContext<string>()

	return (
		<Label
			className={cn(
				!field.state.meta.isValid ? 'text-destructive' : undefined,
				'grid gap-4 w-full'
			)}
		>
			<div>{label}</div>
			<InputMask
				dir="ltr"
				data-slot="input"
				mask="+954 ____-___-____"
				replacement={{ _: /\d/ }}
				className={cn(
					!field.state.meta.isValid
						? 'border-destructive bg-destructive/10'
						: undefined,
					'flex flex-col items-start gap-3 input',
					className
				)}
				{...props}
				type="text"
				value={format(field.state.value, {
					mask: '+954 ____-___-____',
					replacement: { _: /\d/ }
				})}
				onChange={(e) => {
					field.setValue(
						unformat(e.target.value, {
							mask: '+954 ____-___-____',
							replacement: { _: /\d/ }
						})
					)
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
