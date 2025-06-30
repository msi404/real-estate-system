/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { TableColumnHeader } from '@/shared/kit'

export const useContractsColumns = () => {
	const contractsColumns = [
		{
			id: 'contractSerialNumber',
			accessorKey: 'contractSerialNumber',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="رقم العقد" />
			)
		},
		{
			id: 'customerFirstName',
			accessorKey: 'customer.firstName',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="اسم الزبون" />
			)
		},
		{
			id: 'customerPhone',
			accessorKey: 'customer.phoneNumber',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="رقم الهاتف" />
			)
		},
		{
			id: 'startDate',
			accessorKey: 'startDate',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="التاريخ" />
			)
		},
		{
			id: 'status',
			accessorKey: 'status',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الحالة" />
			)
		},
		{
			id: 'unit',
			accessorKey: 'unit.name',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الوحدة" />
			)
		},
		{
			id: 'block',
			accessorKey: 'unit.block.name',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الحي" />
			)
		},
		{
			id: 'pricePerMeter',
			accessorKey: 'newPricePerMeter',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="سعر المتر (د.ع)" />
			)
		},
		{
			id: 'netAmount',
			accessorKey: 'netAmount',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="المبلغ الصافي (د.ع)" />
			)
		}
	]

	return {
		contractsColumns
	}
}
