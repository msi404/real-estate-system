'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/contracts-settings/models'
import { AppPagination, AppTable } from '@/shared/kit'

export const Table: FC = () => {
	const { table, isLoading, isFetching, pagination } = useTable()

	return (
		<div className="space-y-4 w-full">
			<AppTable isLoading={isLoading || isFetching} table={table} />
			<AppPagination table={table} total={pagination.pageSize} />
		</div>
	)
}
