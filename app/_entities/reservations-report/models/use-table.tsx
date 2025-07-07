'use client'
import {
	getCoreRowModel,
	getSortedRowModel,
	type SortingState,
	useReactTable
} from '@tanstack/react-table'
import { useState } from 'react'

import { useColumns } from '@/entities/contracts-report/models'
import {
	type GetApiContractsStatsApiArg,
	useGetApiContractsStatsQuery
} from '@/shared/api'

export const useTable = () => {
	const [globalFilter, setGlobalFilter] = useState<GetApiContractsStatsApiArg>(
		{}
	)
	const [formFilter, setFormFilter] = useState<GetApiContractsStatsApiArg>({})
	const [sorting, setSorting] = useState<SortingState>([])
	const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 })
	const { columns } = useColumns(globalFilter)

	const { data, isLoading, isFetching, refetch, isError, isSuccess } =
		useGetApiContractsStatsQuery({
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
		table,
		refetch,
		formFilter,
		globalFilter,
		setFormFilter,
		resetFilters,
		applyFilters,
		pagination,
		isSuccess,
		isError,
		isFetching,
		isLoading
	}
}
