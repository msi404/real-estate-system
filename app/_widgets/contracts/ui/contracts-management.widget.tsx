'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/contracts/models'
import { Table } from '@/entities/contracts/ui'
import { ResponsiveContainer, TableToolbar } from '@/shared/kit'
import { Filter } from '@/widgets/contracts/ui'

export const ContractManagementWidget: FC = () => {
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
		<ResponsiveContainer>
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
				isSuccess={isSuccess}
				isError={isError}
				isFetching={isFetching}
				isLoading={isLoading}
				pageSize={pagination.pageSize}
			/>
		</ResponsiveContainer>
	)
}
