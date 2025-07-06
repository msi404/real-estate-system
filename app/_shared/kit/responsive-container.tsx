import type { ComponentPropsWithoutRef, FC } from 'react'

import { cn } from '@/shared/lib'

export const ResponsiveContainer: FC<ComponentPropsWithoutRef<'div'>> = ({
	children,
	className
}) => {
	return (
		<div
			className={cn(
				'space-y-4 w-full max-w-full md:max-w-8xl overflow-x-auto',
				className
			)}
		>
			{children}
		</div>
	)
}
