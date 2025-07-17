'use client'
import {
	getCoreRowModel,
	getSortedRowModel,
	type SortingState,
	useReactTable
} from '@tanstack/react-table'
import { useQueryState } from 'nuqs'
import { useEffect, useRef, useState } from 'react'

import { useColumns } from '@/entities/permissions/models'
import type { GetApiPermissionApiArg } from '@/shared/api'
import { useGetApiPermissionQuery } from '@/shared/api/enhanced'

export const useTable = () => {
	const didInitilizeUrl = useRef(false)
	const [globalFilter, setGlobalFilter] = useQueryState<GetApiPermissionApiArg>(
		'filter',
		{
			defaultValue: {},
			parse: (value) => (value ? JSON.parse(value) : {}),
			serialize: (value) => JSON.stringify(value)
		}
	)
	const [formFilter, setFormFilter] = useState<GetApiPermissionApiArg>({})
	const [sorting, setSorting] = useState<SortingState>([])
	const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 })
	const { columns } = useColumns(globalFilter)

	const { data, isLoading, isFetching, refetch, isError, isSuccess } =
		useGetApiPermissionQuery({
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

	useEffect(() => {
		if (!didInitilizeUrl.current) {
			setFormFilter(globalFilter)
			didInitilizeUrl.current = true
		}
	}, [globalFilter])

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
		isError,
		isSuccess,
		isFetching,
		isLoading
	}
}
