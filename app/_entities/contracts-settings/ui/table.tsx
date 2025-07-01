'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/contracts-settings/models'
import { Filter } from '@/entities/contracts-settings/ui'
import { AppPagination, AppTable } from '@/shared/kit'

export const Table: FC = () => {
	const { table, isLoading, isFetching, pagination, refetch } = useTable()

	return (
		<div className="space-y-4 w-full">
			<Filter refetchFn={refetch} isFetching={isFetching} />
			<AppTable isLoading={isLoading || isFetching} table={table} />
			<AppPagination table={table} total={pagination.pageSize} />
		</div>
	)
}
