import { Match, Switch } from '@kudojs/toolbox'
import { Column } from '@tanstack/react-table'

import { Icon } from '@/shared/kit'
import { cn } from '@/shared/lib'
import {
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger
} from '@/shared/ui'

interface DataTableColumnHeaderProps<TData, TValue>
	extends React.HTMLAttributes<HTMLDivElement> {
	column: Column<TData, TValue>
	title: string
}

export function TableColumnHeader<TData, TValue>({
	column,
	title,
	className
}: DataTableColumnHeaderProps<TData, TValue>) {
	if (!column.getCanSort()) {
		return <div className={cn(className)}>{title}</div>
	}

	return (
		<div className={cn('flex items-center space-x-2', className)}>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button
						variant="ghost"
						size="sm"
						className="-ml-3 h-8 data-[state=open]:bg-accent"
					>
						<span>{title}</span>
						<Switch>
							<Match when={column.getIsSorted() === 'desc'}>
								<Icon name="ArrowUpWideNarrow" />
							</Match>
							<Match when={column.getIsSorted() === 'asc'}>
								<Icon name="ArrowDownWideNarrow" />
							</Match>
							<Match when={!column.getIsSorted()}>
								<Icon name="ArrowDownUp" />
							</Match>
						</Switch>
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="start">
					<DropdownMenuItem onClick={() => column.toggleSorting(false)}>
						<Icon name="ArrowUpWideNarrow" />
						تصاعدي
					</DropdownMenuItem>
					<DropdownMenuItem onClick={() => column.toggleSorting(true)}>
						<Icon name="ArrowDownWideNarrow" />
						تنازلي
					</DropdownMenuItem>
					<DropdownMenuSeparator />
					<DropdownMenuItem onClick={() => column.toggleVisibility(false)}>
						<Icon name="Eye" />
						اخفاء
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	)
}
