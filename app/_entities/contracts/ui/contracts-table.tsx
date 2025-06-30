'use client'
import type { FC } from 'react'

import { useContractsTable } from '@/entities/contracts/models'
import { ContractsFilter } from '@/entities/contracts/ui'
import { AppPagination, AppTable } from '@/shared/kit'

export const ContractsTable: FC = () => {
	const {
		contractsTable,
		setFormFilter,
		formFilter,
		globalFilter,
		isLoading,
		isFetching,
		applyFilters,
		pagination,
		resetFilters
	} = useContractsTable()

	const hasFormFilterValues = Object.values(formFilter).some(
		(val) => val !== '' && val !== undefined
	)
	const hasGlobalFilterValues = Object.values(globalFilter).some(
		(val) => val !== '' && val !== undefined
	)

	return (
		<div className="space-y-4 w-full">
			<ContractsFilter
				resetFilters={resetFilters}
				applyFilters={applyFilters}
				setFormFilter={setFormFilter}
				formFilter={formFilter}
				hasFormFilterValues={hasFormFilterValues}
				hasGlobalFilterValues={hasGlobalFilterValues}
			/>
			<AppTable isLoading={isLoading || isFetching} table={contractsTable} />
			<AppPagination table={contractsTable} total={pagination.pageSize} />
		</div>
	)
}
