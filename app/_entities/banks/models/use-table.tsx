'use client'
import {
	getCoreRowModel,
	getSortedRowModel,
	type SortingState,
	useReactTable
} from '@tanstack/react-table'
import { useState } from 'react'

import { useColumns } from '@/entities/banks/models/use-columns'
import { useGetApiBanksQuery } from '@/shared/api/enhanced'

export const useTable = () => {
	const { columns } = useColumns()
	const [sorting, setSorting] = useState<SortingState>([])
	const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 })

	const { data, isLoading, isFetching, refetch, isError, isSuccess } =
		useGetApiBanksQuery({
			skip: pagination.pageIndex * pagination.pageSize,
			take: pagination.pageSize
		})

	const table = useReactTable({
		data: data?.data ?? [],
		columns,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		renderFallbackValue: 'لا توجد بيانات',
		onSortingChange: setSorting,
		onPaginationChange: setPagination,
		manualPagination: true,
		manualFiltering: true,
		pageCount: Math.ceil((data?.totalCount ?? 0) / pagination.pageSize),
		state: {
			pagination,
			sorting
		}
	})

	return {
		refetch,
		table,
		pagination,
		isError,
		isSuccess,
		isFetching,
		isLoading
	}
}
