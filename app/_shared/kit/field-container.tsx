import { Show } from '@kudojs/toolbox'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { Fragment } from 'react'

import { CardContent, SelectSeparator } from '@/shared/ui'

export const FieldContainer: FC<
	ComponentPropsWithoutRef<'div'> & { lastItem?: boolean }
> = ({ className, children, lastItem = false }) => {
	return (
		<Fragment>
			<CardContent className={className}>{children}</CardContent>
			<Show when={!lastItem}>
				<SelectSeparator />
			</Show>
		</Fragment>
	)
}
