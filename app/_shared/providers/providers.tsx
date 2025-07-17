'use client'
import { DirectionProvider } from '@radix-ui/react-direction'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import type { FC, ReactNode } from 'react'

import { StoreProvider } from '@/shared/providers'

export const Providers: FC<{ children: ReactNode }> = ({ children }) => {
	return (
		<StoreProvider>
			<NuqsAdapter>
				<DirectionProvider dir="rtl">{children}</DirectionProvider>
			</NuqsAdapter>
		</StoreProvider>
	)
}
