/* eslint-disable @typescript-eslint/no-explicit-any */
import { For, Show } from '@kudojs/toolbox'
import { flexRender, type Table as TableType } from '@tanstack/react-table'
import { Fragment } from 'react'

import {
	Button,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow
} from '@/shared/ui'

interface AppTableProps<TData> {
	table: TableType<TData>
}

export const AppTable = <TData,>({ table }: AppTableProps<TData>) => {
	return (
		<Fragment>
			<div className="border shadow relative overflow-x-auto">
				<Table style={{ width: '100%' }}>
					<TableHeader className="bg-secondary">
						<For each={table.getHeaderGroups()}>
							{(
								headerGroup: import('@tanstack/react-table').HeaderGroup<any>
							) => (
								<TableRow key={headerGroup.id}>
									<For each={headerGroup.headers}>
										{(header: any) => (
											<TableHead className="text-start" key={header.id}>
												<Show when={!header.isPlaceholder} fallback={null}>
													{flexRender(
														header.column.columnDef.header,
														header.getContext()
													)}
												</Show>
											</TableHead>
										)}
									</For>
								</TableRow>
							)}
						</For>
					</TableHeader>
					<TableBody>
						<Show
							when={table.getRowModel().rows?.length > 0}
							fallback={
								<TableRow>
									<TableCell colSpan={10} className="h-24 text-center">
										لا توجد بيانات
									</TableCell>
								</TableRow>
							}
						>
							<For each={table.getRowModel().rows}>
								{(row: any) => (
									<TableRow
										className="even:bg-slate-50 dark:even:bg-slate-900 h-16"
										key={row.id}
										data-state={row.getIsSelected() && 'selected'}
									>
										<For each={row.getVisibleCells()}>
											{(cell: any) => (
												<TableCell key={cell.id}>
													{flexRender(
														cell.column.columnDef.cell,
														cell.getContext()
													)}
												</TableCell>
											)}
										</For>
									</TableRow>
								)}
							</For>
						</Show>
					</TableBody>
				</Table>

				<div className="flex justify-between items-center p-4">
					<div>
						<Button variant="ghost">
							صفحة {table.getState().pagination.pageIndex + 1} من{' '}
							{table.getPageCount()}
						</Button>
					</div>
					<div className="flex gap-2">
						<Button
							variant="outline"
							onClick={() => table.previousPage()}
							disabled={!table.getCanPreviousPage()}
						>
							السابق
						</Button>
						<Button
							variant="outline"
							onClick={() => table.nextPage()}
							disabled={!table.getCanNextPage()}
						>
							التالي
						</Button>
					</div>
				</div>
			</div>
		</Fragment>
	)
}
