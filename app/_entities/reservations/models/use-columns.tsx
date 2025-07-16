/* eslint-disable @typescript-eslint/no-explicit-any */
import { Match, Switch } from '@kudojs/toolbox'
import { format } from 'date-fns'
import { ar } from 'date-fns/locale'
import parsePhoneNumber from 'libphonenumber-js'
import numeral from 'numeral'
import Highlighter from 'react-highlight-words'

import type { GetApiContractsApiArg } from '@/shared/api'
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
					<Icon name="FilePlus" />
					اضافة عقد
				</DropdownMenuItem>
				<DropdownMenuItem>
					<Icon name="PenBox" />
					تعديل
				</DropdownMenuItem>
				<DropdownMenuItem>
					<Icon name="CircleDollarSign" />
					الدفعات
				</DropdownMenuItem>
				<DropdownMenuItem>
					<Icon name="Printer" />
					طباعة استمارة التقديم
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

export const useColumns = (globalFilter: GetApiContractsApiArg) => {
	const columns = [
		{
			id: 'contractSerialNumber',
			accessorKey: 'contractSerialNumber',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="رقم الاستمارة" />
			)
		},
		{
			id: 'customerFirstName',
			accessorKey: 'customer',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="اسم الزبون" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Switch>
						<Match when={cell.getValue() !== undefined}>
							<div className="max-w-50 break-words whitespace-normal">
								<Highlighter
									searchWords={[globalFilter.customerName!]}
									autoEscape
									textToHighlight={`${cell.getValue().firstName} ${cell.getValue().middleName} ${cell.getValue().thirdName} ${cell.getValue().fourthName}`}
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
			id: 'customerPhone',
			accessorKey: 'customer.phoneNumber',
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
			id: 'startDate',
			accessorKey: 'startDate',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="التاريخ" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<span className="text-muted-foreground">
						{format(cell.getValue(), 'MMMM d, yyyy', { locale: ar })}
					</span>
				)
			}
		},
		{
			id: 'status',
			accessorKey: 'status',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الحالة" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Switch>
						<Match when={cell.getValue() === 1}>
							<Badge className="text-muted-foreground" variant="outline">
								جديد
							</Badge>
						</Match>
						<Match when={cell.getValue() === 3}>
							<Badge className="text-muted-foreground" variant="outline">
								الدفع قيد المعالجة
							</Badge>
						</Match>
						<Match when={cell.getValue() === 5}>
							<Badge className="text-muted-foreground" variant="outline">
								مغلق
							</Badge>
						</Match>
					</Switch>
				)
			}
		},
		{
			id: 'unit',
			accessorKey: 'unit.name',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الوحدة" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Switch>
						<Match when={cell.getValue() !== undefined}>
							<Badge
								variant="outline"
								className="space-x-1 py-1.5 text-muted-foreground"
							>
								<Highlighter
									searchWords={[globalFilter.unitName!]}
									autoEscape
									textToHighlight={cell.getValue()}
								/>
							</Badge>
						</Match>
						<Match when={cell.getValue() === undefined}>
							<span>لا يوجد بيانات</span>
						</Match>
					</Switch>
				)
			}
		},
		{
			id: 'block',
			accessorKey: 'unit.block.name',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الحي" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Badge
						variant="outline"
						className="space-x-1 py-1.5 text-muted-foreground"
					>
						<span>{cell.getValue()}</span>
					</Badge>
				)
			}
		},
		{
			id: 'pricePerMeter',
			accessorKey: 'newPricePerMeter',
			header: 'سعر المتر (د.ع)',
			cell: ({ cell }: { cell: any }) => {
				const value = numeral(cell.getValue())
				return <span>{value.format('0,0')} د.ع.</span>
			}
		},
		{
			id: 'netAmount',
			accessorKey: 'netAmount',
			header: 'المبلغ الصافي (د.ع)',
			cell: ({ cell }: { cell: any }) => {
				const value = numeral(cell.getValue())
				return <span>{value.format('0,0')} د.ع.</span>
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
