import '@/app/_shared/styles/globals.css'

import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { AppHeader, AppSidebar, Container, Protected } from '@/shared/kit'
import { SidebarInset, SidebarProvider } from '@/shared/ui'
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
          <AppHeader />
          <main className="bg-background">
            <Container className="w-full p-4">{children}</Container>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </Protected>
  )
}
