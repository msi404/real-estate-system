'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/banks/models'
import { Filter, Table } from '@/entities/banks/ui'
import { TableToolbar } from '@/shared/kit'

export const BanksManagementWidget: FC = () => {
	const { table, refetch, pagination, isFetching, isLoading } = useTable()

	return (
		<div className="space-y-4 w-full">
			<TableToolbar>
				<Filter isFetching={isFetching} refetchFn={refetch} />
			</TableToolbar>
			<Table
				table={table}
				isFetching={isFetching}
				isLoading={isLoading}
				pageSize={pagination.pageSize}
			/>
		</div>
	)
}
