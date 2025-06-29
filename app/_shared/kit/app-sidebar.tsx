'use client'
import { For } from '@kudojs/toolbox'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type FC } from 'react'

import { LOGO } from '@/shared/assets'
import { SIDEBAR_ITEMS } from '@/shared/config'
import { defineAbilitiesFor } from '@/shared/config/ability'
import { Icon } from '@/shared/kit'
import { cn, useAppSelector } from '@/shared/lib'
import { selectUser } from '@/shared/lib/features/auth-slice'
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarRail
} from '@/shared/ui'

const menuButtonClasses =
	'flex items-center w-full h-12 px-2 py-1.5 rounded-md transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
const iconClasses = '!w-6 !h-6 text-primary'
const textClasses =
	'text-accent-foreground/60 font-bold group-data-[collapsible=icon]:hidden'

export const AppSidebar: FC = () => {
	const pathname = usePathname()
	const user = useAppSelector(selectUser)
	const ability = defineAbilitiesFor(user)

	// Filter groups and their items by permissions
	const visibleGroups = SIDEBAR_ITEMS.map((group) => ({
		...group,
		items: group.items.filter((item) => ability.can('read', item.subject))
	})).filter((group) => group.items.length > 0)

	return (
		<Sidebar collapsible="icon" side="right">
			<SidebarHeader />
			<SidebarContent>
				<Image
					className="mx-auto"
					src={LOGO}
					width={150}
					height={150}
					alt="Logo"
				/>
				<For each={visibleGroups}>
					{(group) =>
						group.collapsible ? (
							<SidebarGroup key={group.title}>
								<Collapsible className="group/collapsible">
									<SidebarGroupLabel asChild>
										<CollapsibleTrigger
											className={menuButtonClasses + ' justify-between border'}
										>
											<span className="flex items-center min-w-0">
												{group.icon && (
													<Icon
														name={group.icon}
														className={iconClasses}
														width={24}
														height={24}
													/>
												)}
												<span className={cn(textClasses, 'mr-2')}>
													{group.title}
												</span>
											</span>
											<ChevronRight className="transition-transform group-data-[state=open]/collapsible:rotate-90" />
										</CollapsibleTrigger>
									</SidebarGroupLabel>
									<CollapsibleContent>
										<SidebarGroupContent>
											<SidebarMenu>
												<For each={group.items}>
													{(item) => (
														<SidebarMenuItem key={item.url}>
															<SidebarMenuButton
																size="lg"
																asChild
																isActive={pathname === item.url}
															>
																<Link href={item.url}>
																	<span className={textClasses}>
																		{item.title}
																	</span>
																</Link>
															</SidebarMenuButton>
														</SidebarMenuItem>
													)}
												</For>
											</SidebarMenu>
										</SidebarGroupContent>
									</CollapsibleContent>
								</Collapsible>
							</SidebarGroup>
						) : (
							<SidebarGroup key={group.title}>
								<SidebarGroupLabel>
									{group.icon && (
										<Icon
											name={group.icon}
											className={iconClasses}
											width={24}
											height={24}
										/>
									)}
									<span className={textClasses}>{group.title}</span>
								</SidebarGroupLabel>
								<SidebarGroupContent>
									<SidebarMenu>
										<For each={group.items}>
											{(item) => (
												<SidebarMenuItem key={item.url}>
													<SidebarMenuButton
														size="lg"
														asChild
														isActive={pathname === item.url}
													>
														<Link href={item.url}>
															<Icon
																className={iconClasses}
																name={item.icon}
																width={24}
																height={24}
															/>
															<span className={textClasses}>{item.title}</span>
														</Link>
													</SidebarMenuButton>
												</SidebarMenuItem>
											)}
										</For>
									</SidebarMenu>
								</SidebarGroupContent>
							</SidebarGroup>
						)
					}
				</For>
			</SidebarContent>
			<SidebarFooter />
			<SidebarRail />
		</Sidebar>
	)
}
