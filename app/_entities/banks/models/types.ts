import type { Table as TableType } from '@tanstack/react-table'

import { type GetApiBanksApiArg } from '@/shared/api'

export interface TableProps {
	isLoading: boolean
	isFetching: boolean
	table: TableType<GetApiBanksApiArg>
	pageSize: number
}
