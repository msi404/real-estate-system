'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/permissions/models'
import { Filter } from '@/entities/permissions/ui'
import { AppPagination, AppTable } from '@/shared/kit'

export const Table: FC = () => {
	const {
		table,
		refetch,
		setFormFilter,
		formFilter,
		globalFilter,
		isLoading,
		isFetching,
		applyFilters,
		pagination,
		resetFilters
	} = useTable()

	const hasFormFilterValues = Object.values(formFilter).some(
		(val) => val !== '' && val !== undefined
	)
	const hasGlobalFilterValues = Object.values(globalFilter).some(
		(val) => val !== '' && val !== undefined
	)

	return (
		<div className="space-y-4 w-full">
			<Filter
				refetchFn={refetch}
				resetFilters={resetFilters}
				applyFilters={applyFilters}
				setFormFilter={setFormFilter}
				formFilter={formFilter}
				isFetching={isFetching}
				hasFormFilterValues={hasFormFilterValues}
				hasGlobalFilterValues={hasGlobalFilterValues}
			/>
			<AppTable isLoading={isLoading || isFetching} table={table} />
			<AppPagination table={table} total={pagination.pageSize} />
		</div>
	)
}
