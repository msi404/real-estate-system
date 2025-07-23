/* eslint-disable @typescript-eslint/no-explicit-any */
import { Match, Switch } from '@kudojs/toolbox'
import parsePhoneNumber from 'libphonenumber-js'
import Highlighter from 'react-highlight-words'

import type { GetApiCustomersApiArg } from '@/shared/api'
import { Icon } from '@/shared/kit'
import { TableColumnHeader } from '@/shared/kit'
import {
	Badge,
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

export const useColumns = (globalFilter: GetApiCustomersApiArg) => {
	const columns = [
		{
			id: 'customerFirstName',
			accessorKey: 'customerFirstName',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="اسم الزبون" />
			),
			cell: ({ row }: { row: any }) => {
				return (
					<Switch>
						<Match when={row.original !== undefined}>
							<div className="max-w-50 break-words whitespace-normal">
								<Highlighter
									searchWords={[globalFilter.customerName!]}
									autoEscape
									textToHighlight={`${row.original.firstName} ${row.original.middleName} ${row.original.thirdName} ${row.original.fourthName}`}
								/>
							</div>
						</Match>
						<Match when={row.original === undefined}>
							<span>لا يوجد بيانات</span>
						</Match>
					</Switch>
				)
			}
		},
		{
			id: 'customerPhone',
			accessorKey: 'phoneNumber',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="رقم الهاتف" />
			),
			cell: ({ cell }: { cell: any }) => {
				const raw = String(cell.getValue())
				const phone = parsePhoneNumber(raw, 'IQ')
				const formattedPhoneNumber =
					phone?.formatNational().split(' ').reverse().join(' ') ??
					'لا يوجد رقم هاتف'
				return (
					<Switch>
						<Match when={cell.getValue() !== undefined}>
							<div className="max-w-50 break-words whitespace-normal">
								<Highlighter
									searchWords={[globalFilter.phoneNumber!]}
									autoEscape
									textToHighlight={formattedPhoneNumber}
								/>
							</div>
						</Match>
						<Match when={cell.getValue() === undefined}>
							<span>لا يوجد بيانات</span>
						</Match>
					</Switch>
				)
			}
		},
		{
			id: 'materialStatus',
			accessorKey: 'materialStatus',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الحالة الاجتماعية" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Switch>
						<Match when={cell.getValue() === 1}>
							<Badge variant="outline">متزوج / متزوجة</Badge>
						</Match>
						<Match when={cell.getValue() === 3}>
							<Badge variant="outline">اعزب / عزباء</Badge>
						</Match>
						<Match when={cell.getValue() === 5}>
							<Badge variant="outline">مطلق / مطلقة</Badge>
						</Match>
						<Match when={cell.getValue() === 5}>
							<Badge variant="outline">ارمل / ارملة</Badge>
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
