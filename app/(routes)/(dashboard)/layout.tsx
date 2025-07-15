import '@/app/_shared/styles/globals.css'

import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { AppSidebar, Container, Protected } from '@/shared/kit'
import {
	Separator,
	SidebarInset,
	SidebarProvider,
	SidebarTrigger
} from '@/shared/ui'

export const viewport: Viewport = {
	themeColor: '#FFFFFF'
}

export const metadata: Metadata = {
	title: 'نظام المبيعات',
	description: 'نظام المبيعات الخاص بمدينة الجواهري'
}

export default async function Layout({
	children
}: Readonly<{
	children: React.ReactNode
	banks: ReactNode
	users: ReactNode
}>) {
	return (
		<Protected>
			<SidebarProvider>
				<AppSidebar />
				<SidebarInset>
					<header className="bg-background z-10 sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4">
						<SidebarTrigger className="-ml-3 m-3 print:hidden" />
						<Separator orientation="vertical" className="mr-2 h-4" />
					</header>

					<main className="bg-background">
						<Container className="w-full p-4">{children}</Container>
					</main>
				</SidebarInset>
			</SidebarProvider>
		</Protected>
	)
}
