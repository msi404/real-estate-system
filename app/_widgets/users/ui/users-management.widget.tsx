'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/users/models'
import { Filter, Table } from '@/entities/users/ui'
import { TableToolbar } from '@/shared/kit'

export const UsersManagementWidget: FC = () => {
	const {
		table,
		refetch,
		formFilter,
		globalFilter,
		setFormFilter,
		resetFilters,
		applyFilters,
		pagination,
		isFetching,
		isLoading
	} = useTable()

	return (
		<div className="space-y-4 w-full">
			<TableToolbar>
				<Filter
					globalFilter={globalFilter}
					formFilter={formFilter}
					applyFilters={applyFilters}
					setFormFilter={setFormFilter}
					resetFilters={resetFilters}
					refetchFn={refetch}
					isFetching={isFetching}
				/>
			</TableToolbar>
			<Table
				table={table}
				isFetching={isFetching}
				isLoading={isLoading}
				pageSize={pagination.pageSize}
			/>
		</div>
	)
}
