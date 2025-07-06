'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/payment-templates/models'
import { Table } from '@/entities/payment-templates/ui'
import { ResponsiveContainer, TableToolbar } from '@/shared/kit'
import { Filter } from '@/widgets/payment-templates/ui'

export const PaymentTemplatesManagementWidget: FC = () => {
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
				isError={isError}
				isSuccess={isSuccess}
				isFetching={isFetching}
				isLoading={isLoading}
				pageSize={pagination.pageSize}
			/>
		</ResponsiveContainer>
	)
}
