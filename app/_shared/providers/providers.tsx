'use client'
import { DirectionProvider } from '@radix-ui/react-direction'
import type { FC, ReactNode } from 'react'

import { StoreProvider } from '@/shared/providers/store-provider'

export const Providers: FC<{ children: ReactNode }> = ({ children }) => {
	return (
		<StoreProvider>
			<DirectionProvider dir="rtl">{children}</DirectionProvider>
		</StoreProvider>
	)
}
