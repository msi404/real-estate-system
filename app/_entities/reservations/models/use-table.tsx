'use client'
import {
	getCoreRowModel,
	getSortedRowModel,
	type SortingState,
	useReactTable
} from '@tanstack/react-table'
import { useState } from 'react'

import { useColumns } from '@/entities/reservations/models'
import {
	type GetApiContractsApiArg,
	useGetApiContractsQuery
} from '@/shared/api'

export const useTable = () => {
	const [globalFilter, setGlobalFilter] = useState<GetApiContractsApiArg>({})
	const [formFilter, setFormFilter] = useState<GetApiContractsApiArg>({})
	const [sorting, setSorting] = useState<SortingState>([])
	const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 })
	const { columns } = useColumns(globalFilter)

	const { data, isLoading, isFetching, refetch, isError, isSuccess } =
		useGetApiContractsQuery({
			skip: pagination.pageIndex * pagination.pageSize,
			take: pagination.pageSize,
			...globalFilter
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
			sorting,
			globalFilter
		}
	})

	const applyFilters = () => {
		table.resetPageIndex()
		setGlobalFilter(() => ({ ...formFilter }))
	}

	const resetFilters = () => {
		setGlobalFilter({})
		setFormFilter(
			(prev) =>
				Object.fromEntries(
					Object.keys(prev).map((key) => [key, ''])
				) as typeof prev
		)
	}
	return {
		refetch,
		table,
		formFilter,
		globalFilter,
		setFormFilter,
		resetFilters,
		applyFilters,
		pagination,
		isError,
		isSuccess,
		isFetching,
		isLoading
	}
}
