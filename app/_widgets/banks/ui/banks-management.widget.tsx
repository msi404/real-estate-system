'use client'
import type { FC } from 'react'

import { useTable } from '@/entities/banks/models'
import { Table } from '@/entities/banks/ui'
import { CreateDialog } from '@/features/manage-banks/ui'
import { TableToolbar } from '@/shared/kit'
import { Filter } from '@/widgets/banks/ui'

export const BanksManagementWidget: FC = () => {
	const {
		table,
		refetch,
		pagination,
		isFetching,
		isLoading,
		isError,
		isSuccess
	} = useTable()

	return (
		<div className="space-y-4 w-full">
			<TableToolbar className="justify-end gap-4">
				<CreateDialog />
				<Filter isFetching={isFetching} refetchFn={refetch} />
			</TableToolbar>
			<Table
				table={table}
				isError={isError}
				isSuccess={isSuccess}
				isFetching={isFetching}
				isLoading={isLoading}
				pageSize={pagination.pageSize}
			/>
		</div>
	)
}
