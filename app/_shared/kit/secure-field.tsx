'use client'
import { For, Show } from '@kudojs/toolbox'
import type { FC, InputHTMLAttributes } from 'react'
import { useState } from 'react'

import { Icon } from '@/shared/kit'
import { cn } from '@/shared/lib'
import { useFieldContext } from '@/shared/models'
import { Button, Input, Label } from '@/shared/ui'

export const SecureField: FC<
	{ label: string } & InputHTMLAttributes<HTMLInputElement>
> = ({ label, ...props }) => {
	const [showPassword, setShowPassword] = useState<boolean>(false)
	const field = useFieldContext<string>()

	return (
		<Label
			className={cn(
				!field.state.meta.isValid ? 'text-destructive' : undefined,
				'flex flex-col items-start gap-3'
			)}
		>
			<div>{label}</div>
			<div className="relative w-full">
				<Input
					type={showPassword ? 'text' : 'password'}
					className={cn(
						!field.state.meta.isValid
							? 'border-destructive bg-destructive/10'
							: undefined,
						'pr-10'
					)}
					{...props}
					value={field.state.value}
					onChange={(e) => field.handleChange(e.target.value)}
				/>
				<Button
					type="button"
					variant="ghost"
					size="sm"
					className="absolute right-0 top-0 px-3 py-2 h-full hover:bg-transparent"
					onClick={() => setShowPassword((prev) => !prev)}
					disabled={props.disabled}
				>
					<Show
						when={showPassword && !props.disabled}
						fallback={<Icon aria-hidden name="EyeOff" />}
					>
						<Icon aria-hidden name="Eye" />
					</Show>
				</Button>
			</div>
			<Show when={!field.state.meta.isValid}>
				<For each={field.state.meta.errors}>
					{(error) => <p className="text-destructive">{error.message}</p>}
				</For>
			</Show>
			<span className="sr-only">
				{showPassword ? 'Hide password' : 'Show password'}
			</span>
		</Label>
	)
}
