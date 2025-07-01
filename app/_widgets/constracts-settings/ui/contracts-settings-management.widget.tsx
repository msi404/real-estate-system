'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/contracts-settings/models'
import { Filter, Table } from '@/entities/contracts-settings/ui'
import { TableToolbar } from '@/shared/kit'

export const ContractSettingsManagementWidget: FC = () => {
	const { table, refetch, isLoading, isFetching, pagination } = useTable()

	return (
		<div className="space-y-4 w-full">
			<TableToolbar>
				<Filter refetchFn={refetch} isFetching={isFetching} />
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
