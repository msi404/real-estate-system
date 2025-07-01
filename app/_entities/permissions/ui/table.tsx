'use client'
import type { FC } from 'react'
import { Fragment } from 'react'

import type { TableProps } from '@/entities/permissions/models'
import { AppPagination, AppTable } from '@/shared/kit'

export const Table: FC<TableProps> = ({
	isFetching,
	isLoading,
	pageSize,
	table
}) => {
	return (
		<Fragment>
			<AppTable isLoading={isLoading || isFetching} table={table} />
			<AppPagination table={table} total={pageSize} />
		</Fragment>
	)
}
