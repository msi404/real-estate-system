/* eslint-disable @typescript-eslint/no-explicit-any */
import { Match, Switch } from '@kudojs/toolbox'
import Highlighter from 'react-highlight-words'

import type { GetApiUnitsApiArg } from '@/shared/api'
import { TableColumnHeader } from '@/shared/kit'
import { Badge } from '@/shared/ui'

export const useColumns = (globalFilter: GetApiUnitsApiArg) => {
	const columns = [
		{
			id: 'name',
			accessorKey: 'name',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الاسم" />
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
			id: 'block',
			accessorKey: 'block.name',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="الحي" />
			)
		},
		{
			id: 'area',
			accessorKey: 'area',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="المساحة" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<div className="space-x-1">
						<span>{cell.getValue()}</span>
						<sup>متر 2</sup>
					</div>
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
							<Badge variant="outline">متاح</Badge>
						</Match>
						<Match when={cell.getValue() === 3}>
							<Badge>مباع</Badge>
						</Match>
						<Match when={cell.getValue() === 2}>
							<Badge variant="destructive">محجوز</Badge>
						</Match>
					</Switch>
				)
			}
		}
	]

	return {
		columns
	}
}
