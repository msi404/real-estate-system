/* eslint-disable @typescript-eslint/no-explicit-any */
import { Match, Switch } from '@kudojs/toolbox'
import Highlighter from 'react-highlight-words'

import type { GetApiUnitsApiArg } from '@/shared/api'
import { Icon, TableColumnHeader } from '@/shared/kit'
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
			id: 'area',
			accessorKey: 'area',
			header: ({ column }: any) => (
				<TableColumnHeader column={column} title="المساحة" />
			),
			cell: ({ cell }: { cell: any }) => {
				return (
					<Badge
						variant="outline"
						className="space-x-1 py-1.5 text-muted-foreground"
					>
						<span>{cell.getValue()}</span>
						<sup>متر 2</sup>
					</Badge>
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
							<Badge variant="outline">
								<Icon
									className="fill-green-500 dark:fill-green-400 text-accent"
									name="CircleCheck"
								/>
								متاح
							</Badge>
						</Match>
						<Match when={cell.getValue() === 3}>
							<Badge variant="outline">
								<Icon color="orange" name="CircleDotDashed" />
								مباع
							</Badge>
						</Match>
						<Match when={cell.getValue() === 2}>
							<Badge variant="outline">
								<Icon name="CircleDashed" />
								محجوز
							</Badge>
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
