/* eslint-disable @typescript-eslint/no-explicit-any */
import { Match, Switch } from '@kudojs/toolbox'
import parsePhoneNumber from 'libphonenumber-js'
import Highlighter from 'react-highlight-words'

import type { GetApiUserApiArg } from '@/shared/api'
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
				<DropdownMenuItem>
					<Icon name="CircleDollarSign" />
					الدفعات
				</DropdownMenuItem>
				<DropdownMenuItem>
					<Icon name="CircleDollarSign" />
					تسديد العقد
				</DropdownMenuItem>
				<DropdownMenuItem>
					<Icon name="Lock" />
					تغيير حالة العقد
				</DropdownMenuItem>
				<DropdownMenuItem>
					<Icon name="Printer" />
					طباعة العقد
				</DropdownMenuItem>
				<DropdownMenuItem>
					<Icon name="Printer" />
					طباعة استمارة التقديم
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

export const useColumns = (globalFilter: GetApiUserApiArg) => {
	const columns = [
		{
			id: 'fullName',
			accessorKey: 'fullName',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الاسم الكامل" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Switch>
						<Match when={cell.getValue() !== undefined}>
							<Highlighter
								searchWords={[globalFilter.name!]}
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
			id: 'email',
			accessorKey: 'email',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="البريد الالكتروني" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Switch>
						<Match when={cell.getValue() !== undefined}>
							<Highlighter
								searchWords={[globalFilter.email!]}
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
			id: 'phoneNumber',
			accessorKey: 'phoneNumber',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="رقم الهاتف" />
			),
			cell: ({ cell }: { cell: any }) => {
				const raw = String(cell.getValue())
				const phone = parsePhoneNumber(raw, 'IQ')
				return (
					<Switch>
						<Match when={cell.getValue() !== undefined}>
							<span>
								{phone?.formatNational().split(' ').reverse().join(' ')}
							</span>
						</Match>
						<Match when={cell.getValue() === undefined}>
							<span>لا يوجد بيانات</span>
						</Match>
					</Switch>
				)
			}
		},
		{
			id: 'role',
			accessorKey: 'role',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الوحدة" />
			)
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
