/* eslint-disable @typescript-eslint/no-explicit-any */
import numeral from 'numeral'
import { Fragment, useState } from 'react'

import type { UpdateContractSettingCommandWithId } from '@/features/manage-contracts-settings/models'
import { EditDialog } from '@/features/manage-contracts-settings/ui'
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

const Options = ({ item }: { item: UpdateContractSettingCommandWithId }) => {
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
			id: 'pricePerMeter',
			accessorKey: 'pricePerMeter',
			header: 'سعر المتر (د.ع)',
			cell: ({ cell }: { cell: any }) => {
				const value = numeral(cell.getValue())
				return <span>{value.format('0,0')} د.ع.</span>
			}
		},
		{
			id: 'managementAmount',
			accessorKey: 'managementAmount',
			header: 'الرسوم الادارية %',
			cell: ({ cell }: { cell: any }) => {
				return (
					<Badge
						variant="outline"
						className="space-x-1 py-1.5 text-muted-foreground"
					>
						<span>{cell.getValue()}%</span>
					</Badge>
				)
			}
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
