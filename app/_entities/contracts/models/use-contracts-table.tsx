'use client'
import {
	getCoreRowModel,
	getSortedRowModel,
	type SortingState,
	useReactTable
} from '@tanstack/react-table'
import { useState } from 'react'

import { useContractsColumns } from '@/entities/contracts/models'
import {
	type GetApiContractsApiArg,
	useGetApiContractsQuery
} from '@/shared/api'

export const useContractsTable = () => {
	const { contractsColumns } = useContractsColumns()
	const [globalFilter, setGlobalFilter] = useState<GetApiContractsApiArg>({})
	const [formFilter, setFormFilter] = useState<GetApiContractsApiArg>({})
	const [sorting, setSorting] = useState<SortingState>([])
	const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 })

	const {
		data: contracts,
		isLoading,
		isFetching
	} = useGetApiContractsQuery({
		skip: pagination.pageIndex * pagination.pageSize,
		take: pagination.pageSize,
		...globalFilter
	})

	const contractsTable = useReactTable({
		data: contracts?.data ?? [],
		columns: contractsColumns,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		renderFallbackValue: 'لا توجد بيانات',
		onSortingChange: setSorting,
		onPaginationChange: setPagination,
		manualPagination: true,
		manualFiltering: true,
		pageCount: Math.ceil((contracts?.totalCount ?? 0) / pagination.pageSize),
		state: {
			pagination,
			sorting,
			globalFilter
		}
	})

	const applyFilters = () => {
		contractsTable.resetPageIndex()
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
		contractsTable,
		formFilter,
		globalFilter,
		setFormFilter,
		resetFilters,
		applyFilters,
		pagination,
		isFetching,
		isLoading
	}
}
