'use client'
import type { Table as TableType } from '@tanstack/react-table'
import type { FC } from 'react'
import { Fragment } from 'react'

import { type ContractSmallDto } from '@/shared/api'
import { AppPagination, AppTable } from '@/shared/kit'

interface TableProps {
	isLoading: boolean
	isFetching: boolean
	table: TableType<ContractSmallDto>
	pageSize: number
}

export const Table: FC<TableProps> = ({
	isFetching,
	isLoading,
	table,
	pageSize
}) => {
	return (
		<Fragment>
			<AppTable isLoading={isLoading || isFetching} table={table} />
			<AppPagination table={table} total={pageSize} />
		</Fragment>
	)
}
