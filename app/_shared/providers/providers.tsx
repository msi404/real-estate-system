'use client'
import type { FC, ReactNode } from 'react'

import { StoreProvider } from '@/shared/providers/store-provider'

export const Providers: FC<{ children: ReactNode }> = ({ children }) => {
	return <StoreProvider>{children}</StoreProvider>
}
