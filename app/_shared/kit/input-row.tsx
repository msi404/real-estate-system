import type { ComponentPropsWithoutRef, FC } from 'react'

import { cn } from '@/shared/lib'

export const InputRow: FC<ComponentPropsWithoutRef<'div'>> = ({
	children,
	className
}) => {
	return (
		<div
			className={cn(
				'flex-col flex items-start md:flex-row md:justify-between gap-3',
				className
			)}
		>
			{children}
		</div>
	)
}
