/* eslint-disable @typescript-eslint/no-explicit-any */
import { Match, Switch } from '@kudojs/toolbox'
import Highlighter from 'react-highlight-words'

import type { GetApiPermissionApiArg } from '@/shared/api'
import { Icon } from '@/shared/kit'
import { TableColumnHeader } from '@/shared/kit'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger
} from '@/shared/ui'

const Options = () => {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger className="hover:cursor-pointer hover:text-slate-950 text-slate-500 rounded-full p-2 mx-auto hover:bg-slate-100">
				<Icon className="mx-auto" name="CircleEllipsis" />
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				<DropdownMenuLabel>الاجرائات</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuItem>
					<Icon name="PenBox" />
					تعديل
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

export const useColumns = (globalFilter: GetApiPermissionApiArg) => {
	const columns = [
		{
			id: 'userDefinedName',
			accessorKey: 'userDefinedName',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الاسم الكامل" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Switch>
						<Match when={cell.getValue() !== undefined}>
							<Highlighter
								searchWords={[globalFilter.userDefinedName!]}
								autoEscape
								textToHighlight={cell.getValue()}
							/>
						</Match>
						<Match when={cell.getValue() === undefined}>
							<span>لا يوجد بيانات</span>
						</Match>
					</Switch>
				)
			}
		},
		{
			id: 'actions',
			accessorKey: 'actions',
			header: 'الاجرائات',
			cell: () => {
				return <Options />
			}
		}
	]

	return {
		columns
	}
}
