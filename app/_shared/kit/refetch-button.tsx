import type { ComponentPropsWithoutRef, FC } from 'react'

import { Icon } from '@/shared/kit'
import { Button } from '@/shared/ui'

export const RefetchButton: FC<
	{
		refetch: VoidFunction
		isFetching: boolean
	} & ComponentPropsWithoutRef<'button'>
> = ({ refetch, isFetching }) => {
	return (
		<Button variant="outline" disabled={isFetching} onClick={refetch}>
			<Icon name="RotateCcw" />
			اعادة التحميل
		</Button>
	)
}
