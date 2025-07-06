'use client'
import type { FC } from 'react'
import { Fragment } from 'react'

import type { TableProps } from '@/entities/contracts-report/models'
import { AppPagination, AppTable } from '@/shared/kit'

export const Table: FC<TableProps> = ({
	isFetching,
	isLoading,
	isError,
	isSuccess,
	pageSize,
	table
}) => {
	return (
		<Fragment>
			<AppTable
				isSuccess={isSuccess}
				isError={isError}
				isLoading={isLoading || isFetching}
				table={table}
			/>
			<AppPagination table={table} total={pageSize} />
		</Fragment>
	)
}
