import { Show } from '@kudojs/toolbox'
import * as React from 'react'

import { cn } from '@/shared/lib'

interface InputProps extends React.ComponentProps<'input'> {
	icon?: React.ReactNode
	iconPosition?: 'left' | 'right'
}

function Input({
	className,
	type,
	icon,
	iconPosition = 'left',
	...props
}: InputProps) {
	const hasIcon = !!icon
	return (
		<div className={cn('relative w-full')}>
			<Show when={hasIcon}>
				<span
					className={cn(
						'absolute inset-y-0 flex items-center pointer-events-none opacity-40',
						iconPosition === 'left' ? 'left-3' : 'right-3'
					)}
				>
					{icon}
				</span>
			</Show>
			<input
				type={type}
				data-slot="input"
				className={cn(
					'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-10 w-full min-w-max rounded-sm border bg-white px-3 py-1 text-base shadow-sm transition-[color,box-shadow] outline-none file:inline-flex file:h-10 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
					'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
					'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
					hasIcon && iconPosition === 'left' && 'pl-10',
					hasIcon && iconPosition === 'right' && 'pr-10',
					className
				)}
				{...props}
			/>
		</div>
	)
}

export { Input }
