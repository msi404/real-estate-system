import type { Table as TableType } from '@tanstack/react-table'

import { type PaymentTemplateDetailDto } from '@/shared/api'

export interface TableProps {
	isLoading: boolean
	isFetching: boolean
	table: TableType<PaymentTemplateDetailDto>
	pageSize: number
}
