import '@/app/_shared/styles/globals.css'

import type { ReactNode } from 'react'

import { Container, Icon } from '@/shared/kit'
import {
	Card,
	CardHeader,
	CardTitle,
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger
} from '@/shared/ui'

export default async function Layout({
	banks,
	users,
	contractsSettings
}: Readonly<{
	banks: ReactNode
	users: ReactNode
	contractsSettings: ReactNode
}>) {
	return (
		<Container className="w-full p-4">
			{/* {children} */}
			<Tabs defaultValue="users" className="flex flex-col gap-2">
				<TabsList>
					<TabsTrigger value="users">المتستخدمين</TabsTrigger>
					<TabsTrigger value="banks">المصارف</TabsTrigger>
					<TabsTrigger value="contractsSettings">اعدادات العقود</TabsTrigger>
				</TabsList>
				<TabsContent value="banks">
					<Card className="h-fit overflow-clip p-2 shadow-none">
						<CardHeader className="flex items-center justify-between">
							<CardTitle className="font-extrabold text-2xl mt-6">
								ادارة المصارف
							</CardTitle>
							<div className="bg-primary p-4 rounded-full text-accent mt-4">
								<Icon name="Landmark" size={40} />
							</div>
						</CardHeader>
						{banks}
					</Card>
				</TabsContent>
				<TabsContent value="users">
					<Card className="h-fit overflow-clip p-2 shadow-none">
						<CardHeader className="flex items-center justify-between">
							<CardTitle className="font-extrabold text-2xl mt-6">
								ادارة المستخدمين
							</CardTitle>
							<div className="bg-primary p-4 rounded-full text-accent mt-4">
								<Icon name="Users" size={40} />
							</div>
						</CardHeader>
						{users}
					</Card>
				</TabsContent>
				<TabsContent value="contractsSettings">
					<Card className="h-fit overflow-clip p-2 shadow-none">
						<CardHeader className="flex items-center justify-between">
							<CardTitle className="font-extrabold text-2xl mt-6">
								ادارة اعدادات العقود
							</CardTitle>
							<div className="bg-primary p-4 rounded-full text-accent mt-4">
								<Icon name="Settings" size={40} />
							</div>
						</CardHeader>
						{contractsSettings}
					</Card>
				</TabsContent>
			</Tabs>
		</Container>
	)
}
