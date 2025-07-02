'use client'
import type { FC } from 'react'
import { Fragment } from 'react'

import type { TableProps } from '@/entities/contracts-settings/models'
import { AppPagination, AppTable } from '@/shared/kit'

export const Table: FC<TableProps> = ({
	isFetching,
	isLoading,
	isError,
	isSuccess,
	table,
	pageSize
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
