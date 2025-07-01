import type { Table as TableType } from '@tanstack/react-table'

import { type CreatePermissionGroupForm } from '@/shared/api'

export interface TableProps {
	isLoading: boolean
	isFetching: boolean
	table: TableType<CreatePermissionGroupForm>
	pageSize: number
}
