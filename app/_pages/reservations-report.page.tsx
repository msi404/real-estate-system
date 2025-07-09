'use client'
import { useTable } from '@/entities/reservations-report/models'
import { Table, ToolbarOptions } from '@/entities/reservations-report/ui'
import { PageContainer, ResponsiveContainer, TableToolbar } from '@/shared/kit'

export const ReservationsReportPage = () => {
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
		<PageContainer>
			<ResponsiveContainer>
				<TableToolbar>
					<ToolbarOptions
						formFilter={formFilter}
						setFormFilter={setFormFilter}
						resetFilters={resetFilters}
						globalFilter={globalFilter}
						applyFilters={applyFilters}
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
		</PageContainer>
	)
}
