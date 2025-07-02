import type { Table as TableType } from '@tanstack/react-table'

import { type ContractSmallDto } from '@/shared/api'

export interface TableProps {
	isSuccess: boolean
	isError: boolean
	isLoading: boolean
	isFetching: boolean
	table: TableType<ContractSmallDto>
	pageSize: number
}
