'use client'
import type { FC } from 'react'
import { Fragment } from 'react'

import { RefetchButton } from '@/shared/kit'

export const Filter: FC<{
	refetchFn: VoidFunction
	isFetching: boolean
}> = ({ refetchFn, isFetching }) => {
	return (
		<Fragment>
			<div className="space-x-3 flex justify-end w-full items-center">
				<RefetchButton isFetching={isFetching} refetch={refetchFn} />
			</div>
		</Fragment>
	)
}
