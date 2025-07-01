'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/banks/models/use-table'
import { Filter } from '@/entities/banks/ui'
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
