'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/reservations/models'
import { Table } from '@/entities/reservations/ui'
import { ResponsiveContainer, TableToolbar } from '@/shared/kit'
import { ToolbarOptions } from '@/widgets/reservations/ui'

export const ReservationsManagementWidget: FC = () => {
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
				<ToolbarOptions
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
		</ResponsiveContainer>
	)
}
