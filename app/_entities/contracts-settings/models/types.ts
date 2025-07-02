import type { Table as TableType } from '@tanstack/react-table'

import { type ContractSettingDto2 } from '@/shared/api'

export interface TableProps {
	isLoading: boolean
	isFetching: boolean
	isError: boolean
	isSuccess: boolean
	table: TableType<ContractSettingDto2>
	pageSize: number
}
