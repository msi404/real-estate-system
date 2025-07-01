'use client'
import type { FC } from 'react'
import { Fragment } from 'react'

import type { TableProps } from '@/entities/contracts-settings/models'
import { AppPagination, AppTable } from '@/shared/kit'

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
