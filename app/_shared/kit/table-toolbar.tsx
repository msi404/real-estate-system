import type { FC, ReactNode } from 'react'

import { Card, CardContent } from '@/shared/ui'

export const TableToolbar: FC<{ children: ReactNode }> = ({ children }) => {
	return (
		<Card className="w-full max-w-full md:max-w-8xl mx-auto overflow-hidden">
			<CardContent className="p-2 overflow-x-auto flex justify-between">
				{children}
			</CardContent>
		</Card>
	)
}
