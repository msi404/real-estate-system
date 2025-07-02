'use client'
import type { FC } from 'react'
import { Fragment } from 'react'

import type { TableProps } from '@/entities/users/models'
import { AppPagination, AppTable } from '@/shared/kit'

export const Table: FC<TableProps> = ({
	isFetching,
	isLoading,
	isSuccess,
	isError,
	pageSize,
	table
}) => {
	return (
		<Fragment>
			<AppTable
				isError={isError}
				isSuccess={isSuccess}
				isLoading={isLoading || isFetching}
				table={table}
			/>
			<AppPagination table={table} total={pageSize} />
		</Fragment>
	)
}
