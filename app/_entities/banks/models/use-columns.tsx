/* eslint-disable @typescript-eslint/no-explicit-any */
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

export const useColumns = () => {
	const columns = [
		{
			id: 'name',
			accessorKey: 'name',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الاسم" />
			)
		},
		{
			id: 'accountNumber',
			accessorKey: 'accountNumber',
			header: 'رقم الحساب'
		},
		{
			id: 'accountName',
			accessorKey: 'accountName',
			header: 'اسم صاحب الحساب'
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
