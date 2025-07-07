/* eslint-disable @typescript-eslint/no-explicit-any */
import { Match, Switch } from '@kudojs/toolbox'
import parsePhoneNumber from 'libphonenumber-js'
import { Fragment, useState } from 'react'
import Highlighter from 'react-highlight-words'

import type { UpdateUserFormWithId } from '@/features/manage-users/models'
import { EditDialog, EditPermissionsDialog } from '@/features/manage-users/ui'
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

const Options = ({ item }: { item: UpdateUserFormWithId }) => {
	const [isDialogOpen, setIsDialogOpen] = useState(false)
	const [isPermissionDialogOpen, setIsPermissionDialogOpen] = useState(false)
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
					<DropdownMenuItem onClick={() => setIsPermissionDialogOpen(true)}>
						<Icon name="Lock" />
						الصلاحيات
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
			<EditDialog
				item={item}
				isDialogOpen={isDialogOpen}
				setIsDialogOpen={setIsDialogOpen}
			/>
			<EditPermissionsDialog
				item={item}
				isDialogOpen={isPermissionDialogOpen}
				setIsDialogOpen={setIsPermissionDialogOpen}
			/>
		</Fragment>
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
				<TableColumnHeader column={column} title="دور" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Switch>
						<Match when={cell.getValue() === 0}>
							<span>مسؤول</span>
						</Match>
						<Match when={cell.getValue() === 1}>
							<span>مستخدم</span>
						</Match>
					</Switch>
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
