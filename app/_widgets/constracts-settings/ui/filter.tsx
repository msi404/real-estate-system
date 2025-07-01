'use client'
import type { FC } from 'react'

import { RefetchButton } from '@/shared/kit'

export const Filter: FC<{
	refetchFn: VoidFunction
	isFetching: boolean
}> = ({ refetchFn, isFetching }) => {
	return (
		<div className="space-x-3 flex justify-end w-full items-center">
			<RefetchButton isFetching={isFetching} refetch={refetchFn} />
		</div>
	)
}
