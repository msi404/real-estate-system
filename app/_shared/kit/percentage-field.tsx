'use client'
import { For, Show } from '@kudojs/toolbox'
import type { FC, InputHTMLAttributes } from 'react'
import CurrencyFormat from 'react-currency-format'

import { cn } from '@/shared/lib'
import { useFieldContext } from '@/shared/models'
import { Label } from '@/shared/ui'

export const PercentageField: FC<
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
			<CurrencyFormat
				className={cn(
					!field.state.meta.isValid
						? 'border-destructive bg-destructive/10'
						: undefined,
					'flex flex-col items-start gap-3 input',
					className
				)}
				onValueChange={(values) => {
					if (parseInt(values.value) > 100) {
						values.value = '100'
					} else if (parseInt(values.value) < 0) {
						values.value = '0'
					}
					field.setValue(parseInt(values.value))
				}}
				// eslint-disable-next-line @typescript-eslint/ban-ts-comment
				//@ts-expect-error
				value={String(field.state.value)}
				{...props}
				suffix={'%'}
			/>
			<Show when={!field.state.meta.isValid}>
				<For each={field.state.meta.errors}>
					{(error) => <p className="text-destructive">{error.message}</p>}
				</For>
			</Show>
		</Label>
	)
}
