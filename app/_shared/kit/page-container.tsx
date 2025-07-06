import type { ComponentPropsWithoutRef, FC } from 'react'

import { cn } from '@/shared/lib'

export const PageContainer: FC<ComponentPropsWithoutRef<'div'>> = ({
	children,
	className
}) => {
	return (
		<div
			className={cn(
				'grid items-center justify-items-center min-h-screen py-12',
				className
			)}
		>
			{children}
		</div>
	)
}
