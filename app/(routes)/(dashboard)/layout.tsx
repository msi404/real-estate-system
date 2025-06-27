import '@/app/_shared/styles/globals.css'

import type { Metadata, Viewport } from 'next'

import { AppSidebar, Container, Protected } from '@/shared/kit'
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
	Toaster
} from '@/shared/ui'

export const viewport: Viewport = {
	themeColor: '#FFFFFF'
}

export const metadata: Metadata = {
	title: 'برنامج المراقب',
	description: 'برنامج المراقب الخاص بادارة العملية الانتخابية.'
}

export default async function Layout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<Protected>
			<SidebarProvider>
				<AppSidebar />
				<SidebarInset>
					<Container className="w-full p-4">
						<SidebarTrigger className="-ml-1 print:hidden" />
						{children}
					</Container>
					<Toaster richColors />
				</SidebarInset>
			</SidebarProvider>
		</Protected>
	)
}
