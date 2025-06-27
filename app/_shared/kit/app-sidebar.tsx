'use client'
import { For } from '@kudojs/toolbox'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type FC } from 'react'

import { LOGO } from '@/shared/assets'
import { SIDEBAR_ITEMS } from '@/shared/config'
import { defineAbilitiesFor } from '@/shared/config/ability'
import { Icon } from '@/shared/kit'
import { useAppSelector } from '@/shared/lib'
import { selectUser } from '@/shared/lib/features/auth-slice'
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem
} from '@/shared/ui'
export const AppSidebar: FC = () => {
	const pathname = usePathname()
	const user = useAppSelector(selectUser)
	const ability = defineAbilitiesFor(user)

	const visibleItems = SIDEBAR_ITEMS.filter((item) =>
		ability.can('read', item.subject)
	)

	return (
		<Sidebar collapsible="icon" side="right">
			<SidebarHeader />
			<SidebarContent>
				<Image
					className="mx-auto"
					src={LOGO}
					width={200}
					height={200}
					alt="Logo"
				/>
				<SidebarGroup>
					<SidebarGroupLabel>العناصر</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>
							<For each={visibleItems}>
								{(item) => (
									<SidebarMenuItem key={item.url}>
										<SidebarMenuButton size="lg" asChild>
											<Link
												className={`${
													pathname === item.url ? 'bg-primary/20' : ''
												} hover:bg-blue-200/20`}
												href={item.url}
											>
												<Icon
													className="!w-6 !h-6 text-primary"
													name={item.icon}
													width={24}
													height={24}
												/>
												<span className="text-accent-foreground/60 font-bold">
													{item.title}
												</span>
											</Link>
										</SidebarMenuButton>
									</SidebarMenuItem>
								)}
							</For>
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>
			<SidebarFooter />
		</Sidebar>
	)
}
