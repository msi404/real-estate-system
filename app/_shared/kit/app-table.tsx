/* eslint-disable @typescript-eslint/no-explicit-any */
import { For, Match, Show, Switch } from '@kudojs/toolbox'
import {
	flexRender,
	type HeaderGroup,
	type Table as TableType
} from '@tanstack/react-table'

import { Icon } from '@/shared/kit'
import {
	Button,
	Card,
	CardContent,
	Skeleton,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow
} from '@/shared/ui'

interface AppTableProps<TData> {
	table: TableType<TData>
	isLoading: boolean
	isError?: boolean
	isSuccess?: boolean
}

export const AppTable = <TData,>({
	table,
	isError,
	isSuccess,
	isLoading
}: AppTableProps<TData>) => {
	return (
		<Card className="w-full max-w-full md:max-w-8xl mx-auto overflow-hidden p-0">
			<CardContent className="p-0 overflow-x-auto">
				<Table style={{ minWidth: 'max-content' }}>
					<TableHeader className="bg-muted">
						<For each={table.getHeaderGroups()}>
							{(headerGroup: HeaderGroup<any>) => (
								<TableRow key={headerGroup.id}>
									<For each={headerGroup.headers}>
										{(header: any) => (
											<TableHead
												className="text-start text-muted-foreground"
												key={header.id}
											>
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
						<Switch>
							<Match when={isError}>
								<TableRow>
									<TableCell colSpan={table.getAllColumns().length}>
										<div className="flex flex-col md:items-center justify-center my-4 gap-4">
											<div className="flex gap-4">
												<h1 className="font-extrabold text-lg">
													يبدو ان هناك خطاأ في الخادم
												</h1>
												<Icon color="orange" name="TriangleAlert" />
											</div>

											<p className="text-muted-foreground">
												يرجى المحاولة في وقت لاحق
											</p>
											<Icon size={120} color="red" name="ServerCrash" />
										</div>
									</TableCell>
								</TableRow>
							</Match>
							<Match when={isLoading}>
								{Array.from({ length: 15 }).map(() => (
									<TableRow
										key={`loading-row-${crypto.randomUUID()}`}
										tabIndex={-1}
									>
										{Array.from({ length: table.getAllColumns().length }).map(
											() => (
												<TableCell
													key={`skeleton-cell-${crypto.randomUUID()}`}
													className="px-4 py-2 truncate max-w-0 text-left"
													tabIndex={-1}
												>
													<Skeleton className="h-6 w-full" />
												</TableCell>
											)
										)}
									</TableRow>
								))}
							</Match>
							<Match when={isSuccess}>
								<For each={table.getRowModel().rows}>
									{(row: any) => (
										<TableRow
											className="even:bg-slate-100 dark:even:bg-slate-900 h-16"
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
							</Match>
						</Switch>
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
			</CardContent>
		</Card>
	)
}
