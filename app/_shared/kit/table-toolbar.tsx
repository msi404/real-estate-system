import type { FC, ReactNode } from 'react'

import { cn } from '@/shared/lib'
import { Card, CardContent } from '@/shared/ui'

export const TableToolbar: FC<{ children: ReactNode; className?: string }> = ({
	children,
	className
}) => {
	return (
		<Card className="w-full max-w-full md:max-w-8xl mx-auto overflow-hidden">
			<CardContent
				className={cn(
					'p-2 overflow-x-auto flex items-start gap-4 justify-between',
					className
				)}
			>
				{children}
			</CardContent>
		</Card>
	)
}
