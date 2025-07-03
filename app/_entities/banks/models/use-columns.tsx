/* eslint-disable @typescript-eslint/no-explicit-any */
import { Fragment, useState } from 'react'

import type { UpdateBankFormWithId } from '@/features/manage-banks/models'
import { EditDialog } from '@/features/manage-banks/ui'
import { Icon, TableColumnHeader } from '@/shared/kit'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger
} from '@/shared/ui'

const Options = ({ item }: { item: UpdateBankFormWithId }) => {
	const [isDialogOpen, setIsDialogOpen] = useState(false)
	return (
		<Fragment>
			<DropdownMenu>
				<DropdownMenuTrigger className="hover:cursor-pointer hover:text-slate-950 text-slate-500 rounded-full p-2 mx-auto hover:bg-slate-100">
					<Icon className="mx-auto" name="CircleEllipsis" />
				</DropdownMenuTrigger>
				<DropdownMenuContent>
					<DropdownMenuLabel>الاجرائات</DropdownMenuLabel>
					<DropdownMenuSeparator />
					<DropdownMenuItem onClick={() => setIsDialogOpen(true)}>
						<Icon name="SquarePen" />
						تعديل
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
			<EditDialog
				item={item}
				isDialogOpen={isDialogOpen}
				setIsDialogOpen={setIsDialogOpen}
			/>
		</Fragment>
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
			cell: ({ row }: { row: any }) => {
				return <Options item={row.original} />
			}
		}
	]

	return {
		columns
	}
}
