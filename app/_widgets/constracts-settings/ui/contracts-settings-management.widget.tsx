'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/contracts-settings/models'
import { Table } from '@/entities/contracts-settings/ui'
import { CreateDialog } from '@/features/manage-contracts-settings/ui'
import { ResponsiveContainer, TableToolbar } from '@/shared/kit'
import { Filter } from '@/widgets/constracts-settings/ui'

export const ContractSettingsManagementWidget: FC = () => {
	const {
		table,
		refetch,
		isLoading,
		isFetching,
		pagination,
		isError,
		isSuccess
	} = useTable()

	return (
		<ResponsiveContainer>
			<TableToolbar className="justify-end gap-4">
				<CreateDialog />
				<Filter refetchFn={refetch} isFetching={isFetching} />
			</TableToolbar>
			<Table
				isError={isError}
				isSuccess={isSuccess}
				table={table}
				isFetching={isFetching}
				isLoading={isLoading}
				pageSize={pagination.pageSize}
			/>
		</ResponsiveContainer>
	)
}
