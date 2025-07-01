'use client'
import type { FC } from 'react'

import { RefetchButton } from '@/shared/kit'
import { Card, CardContent } from '@/shared/ui'

export const Filter: FC<{
	refetchFn: VoidFunction
	isFetching: boolean
}> = ({ refetchFn, isFetching }) => {
	return (
		<Card className="w-full max-w-full md:max-w-8xl mx-auto overflow-hidden">
			<CardContent className="p-2 overflow-x-auto flex justify-end">
				<div className="space-x-3 flex justify-center items-center">
					<RefetchButton isFetching={isFetching} refetch={refetchFn} />
				</div>
			</CardContent>
		</Card>
	)
}
