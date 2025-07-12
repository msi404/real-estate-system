'use client'

import { For, Show } from '@kudojs/toolbox'
import { format } from 'date-fns'
import { Calendar1Icon } from 'lucide-react'
import { type FC } from 'react'

import { cn } from '@/shared/lib'
import { useFieldContext } from '@/shared/models'
import {
	Button,
	Calendar,
	Label,
	Popover,
	PopoverContent,
	PopoverTrigger
} from '@/shared/ui'

export const DatePickerField: FC<{
	label: string
	disabled?: boolean
	className?: string
}> = ({ disabled, className, label }) => {
	const field = useFieldContext<Date | null>()
	return (
		<Popover>
			<Label
				className={cn(
					!field.state.meta.isValid ? 'text-destructive' : undefined,
					'grid gap-4 w-full'
				)}
			>
				<div>{label}</div>
				<PopoverTrigger className={cn(className)} asChild>
					<Button
						variant="outline"
						className={cn(
							!field.state.meta.isValid
								? 'border-destructive bg-destructive/10'
								: undefined,
							'w-full justify-start text-left font-normal bg-white',
							!field.state.value && 'text-muted-foreground'
						)}
					>
						<Calendar1Icon className="mr-2 w-4 h-4" />
						{field.state.value ? (
							format(field.state.value, 'PPP')
						) : (
							<span>{label}</span>
						)}{' '}
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-auto p-0">
					<Calendar
						showOutsideDays={false}
						disabled={disabled}
						mode="single"
						// eslint-disable-next-line @typescript-eslint/ban-ts-comment
						//@ts-expect-error
						selected={field.state.value}
						captionLayout="dropdown-buttons"
						// eslint-disable-next-line @typescript-eslint/ban-ts-comment
						//@ts-expect-error
						onSelect={(value) => field.setValue(value)}
						initialFocus
						fromYear={1960}
						toYear={2050}
					/>
				</PopoverContent>
				<Show when={!field.state.meta.isValid}>
					<For each={field.state.meta.errors}>
						{(error) => <p className="text-destructive">{error.message}</p>}
					</For>
				</Show>
			</Label>
		</Popover>
	)
}
