'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/units/models'
import { Table } from '@/entities/units/ui'
import { TableToolbar } from '@/shared/kit'
import { Filter } from '@/widgets/units/ui'

export const UnitsManagementWidget: FC = () => {
	const {
		table,
		refetch,
		formFilter,
		globalFilter,
		setFormFilter,
		resetFilters,
		applyFilters,
		pagination,
		isError,
		isSuccess,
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
				isError={isError}
				isSuccess={isSuccess}
				isFetching={isFetching}
				isLoading={isLoading}
				pageSize={pagination.pageSize}
			/>
		</div>
	)
}
