'use client'
import { For, Match, Show, Switch } from '@kudojs/toolbox'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type FC } from 'react'

import { LOGO } from '@/shared/assets'
import { SIDEBAR_ITEMS } from '@/shared/config'
import { defineAbilitiesFor } from '@/shared/config/ability'
import { AppSettings } from '@/shared/kit'
import { Icon } from '@/shared/kit'
import { useAppSelector } from '@/shared/lib'
import { selectUser } from '@/shared/lib/features/auth-slice'
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
	Separator,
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

export const AppSidebar: FC = () => {
	const pathname = usePathname()
	const user = useAppSelector(selectUser)
	const ability = defineAbilitiesFor(user)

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
					{(group) => (
						<Switch>
							<Match when={group.collapsible}>
								<SidebarGroup key={group.title}>
									<Collapsible className="group/collapsible">
										<SidebarGroupLabel asChild>
											<CollapsibleTrigger className="sidebar-btn justify-between border">
												<span className="flex items-center min-w-0">
													<Show when={group.icon}>
														<Icon
															name={group.icon!}
															className="!w-6 !h-6 text-primary"
															width={24}
															height={24}
														/>
													</Show>
													<span className="text-accent-foreground/60 font-bold group-data-[collapsible=icon]:hidden mr-2">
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
																		<span className="text-accent-foreground/60 font-bold group-data-[collapsible=icon]:hidden">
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
							</Match>
							<Match when={!group.collapsible}>
								<SidebarGroup key={group.title}>
									<SidebarGroupLabel>
										<Show when={group.icon}>
											<Icon
												name={group.icon!}
												className="!w-6 !h-6 text-primary"
												width={24}
												height={24}
											/>
										</Show>
										<span className="text-accent-foreground/60 font-bold group-data-[collapsible=icon]:hidden">
											{group.title}
										</span>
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
																	className="!w-6 !h-6 text-primary group-data-[collapsible=icon]:mx-auto"
																	name={item.icon}
																	width={24}
																	height={24}
																/>
																<span className="text-accent-foreground/60 font-bold group-data-[collapsible=icon]:hidden">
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
							</Match>
						</Switch>
					)}
				</For>
			</SidebarContent>
			<Separator />
			<SidebarFooter>
				<AppSettings />
			</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	)
}
