/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client'

import { Show } from '@kudojs/toolbox'
import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react'
import { type FC, useState } from 'react'

import { cn } from '@/shared/lib'
import { useFieldContext } from '@/shared/models'
import {
	Button,
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	Label,
	Popover,
	PopoverContent,
	PopoverTrigger
} from '@/shared/ui'

export const ComboboxField: FC<{
	placeholder: string
	label: string
	className?: string
	disabled?: boolean
	options: { value: string | number; label: string }[]
}> = ({ placeholder, label, className, disabled, options }) => {
	const [open, setOpen] = useState(false)
	const [value, setValue] = useState('')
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
		<Popover open={open} modal onOpenChange={setOpen}>
			<Label
				className={cn(
					!field.state.meta.isValid ? 'text-destructive' : undefined,
					'grid gap-4 w-full'
				)}
			>
				<div>{label}</div>
				<PopoverTrigger asChild>
					<Button
						disabled={disabled}
						variant="outline"
						role="combobox"
						aria-expanded={open}
						className={cn(
							!field.state.meta.isValid
								? 'border-destructive bg-destructive/10'
								: undefined,
							'w-full bg-white justify-start',
							className
						)}
					>
						<Show when={field.state.value} fallback={placeholder}>
							{
								options.find((option) => option.value === field.state.value)
									?.label
							}
						</Show>
						<ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
					</Button>
				</PopoverTrigger>
				<PopoverContent className="md:w-68 p-0">
					<Command>
						<CommandInput placeholder={placeholder} />
						<CommandList>
							<CommandEmpty>لا توجد بيانات</CommandEmpty>
							<CommandGroup>
								{options.map((option) => (
									<CommandItem
										key={option.value}
										//@ts-expect-error
										value={option.value}
										onSelect={(currentValue) => {
											handleValueChange(currentValue)
											setValue(currentValue === value ? '' : currentValue)
											setOpen(false)
										}}
									>
										<CheckIcon
											className={cn(
												'mr-2 h-4 w-4',
												value === option.value ? 'opacity-100' : 'opacity-0'
											)}
										/>
										{option.label}
									</CommandItem>
								))}
							</CommandGroup>
						</CommandList>
					</Command>
				</PopoverContent>
			</Label>
		</Popover>
	)
}
