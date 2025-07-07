/* eslint-disable @typescript-eslint/no-explicit-any */
import { Match, Switch } from '@kudojs/toolbox'
import { format } from 'date-fns'
import parsePhoneNumber from 'libphonenumber-js'
import numeral from 'numeral'
import Highlighter from 'react-highlight-words'

import type { GetApiContractsStatsApiArg } from '@/shared/api'
import { TableColumnHeader } from '@/shared/kit'
import { Badge } from '@/shared/ui'

export const useColumns = (globalFilter: GetApiContractsStatsApiArg) => {
	const columns = [
		{
			id: 'contractId',
			accessorKey: 'contractId',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="رقم العقد" />
			)
		},
		{
			id: 'customerFirstName',
			accessorKey: 'customer.firstName',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="اسم الزبون" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Switch>
						<Match when={cell.getValue() !== undefined}>
							<Highlighter
								searchWords={[globalFilter.customerName!]}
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
			id: 'createDate',
			accessorKey: 'createDate',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="تاريخ الانشاء" />
			),
			cell: ({ cell }: { cell: any }) => {
				return <span>{format(cell.getValue(), 'yyyy/MM/dd')}</span>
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
							<Badge>جديد</Badge>
						</Match>
						<Match when={cell.getValue() === 3}>
							<Badge variant="warning">الدفع قيد المعالجة</Badge>
						</Match>
						<Match when={cell.getValue() === 5}>
							<Badge variant="destructive">مغلق</Badge>
						</Match>
					</Switch>
				)
			}
		},
		{
			id: 'residenceAddress',
			accessorKey: 'customer.residenceAddress',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="العنوان" />
			)
		},
		{
			id: 'unitName',
			accessorKey: 'unitName',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الوحدة" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Switch>
						<Match when={cell.getValue() !== undefined}>
							<Highlighter
								searchWords={[globalFilter.unitName!]}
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
			id: 'managementAmount',
			accessorKey: 'managementAmount',
			header: 'الرسوم الادارية (د.ع)',
			cell: ({ cell }: { cell: any }) => {
				const value = numeral(cell.getValue())
				return <span>{value.format('0,0')} د.ع.</span>
			}
		},
		{
			id: 'paidAmound',
			accessorKey: 'paidAmount',
			header: ' المبلغ المسدد (د.ع)',
			cell: ({ cell }: { cell: any }) => {
				const value = numeral(cell.getValue())
				return <span>{value.format('0,0')} د.ع.</span>
			}
		},
		{
			id: 'totalPrice',
			accessorKey: 'totalPrice',
			header: 'المبلغ الكلي (د.ع)',
			cell: ({ cell }: { cell: any }) => {
				const value = numeral(cell.getValue())
				return <span>{value.format('0,0')} د.ع.</span>
			}
		},
		{
			id: 'unpaidAmount',
			accessorKey: 'unpaidAmount',
			header: 'المبلغ المتبقي (د.ع)',
			cell: ({ row }: { row: any }) => {
				const value = numeral(row.original.totalPrice - row.original.paidAmount)
				return <span>{value.format('0,0')} د.ع.</span>
			}
		}
	]

	return {
		columns
	}
}
