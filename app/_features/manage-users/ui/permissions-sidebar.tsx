'use client'
import { For } from '@kudojs/toolbox'
import { type FC } from 'react'

import { SIDEBAR_ITEMS } from '@/features/manage-users/models'
import { Icon } from '@/shared/kit'
import {
	SidebarContent,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem
} from '@/shared/ui'

export const PermissionsSidebar: FC<{
	onSelect?: (item: (typeof SIDEBAR_ITEMS)[number]) => void
	selectedSidebarItem: (typeof SIDEBAR_ITEMS)[number]
}> = ({ onSelect, selectedSidebarItem }) => {
	return (
		<SidebarContent className="py-8 border border-l">
			<For each={SIDEBAR_ITEMS}>
				{(item) => (
					<SidebarMenu key={item.uri}>
						<SidebarMenuItem className="px-2">
							<SidebarMenuButton
								className="cursor-pointer"
								size="lg"
								onClick={() => onSelect?.(item)}
								isActive={selectedSidebarItem.uri === item.uri}
							>
								<Icon
									className="!w-6 !h-6 text-primary group-data-[collapsible=icon]:mx-auto"
									name={item.icon}
									width={24}
									height={24}
								/>
								<span className="text-accent-foreground/60 font-bold group-data-[collapsible=icon]:hidden">
									{item.title}
								</span>
							</SidebarMenuButton>
						</SidebarMenuItem>
					</SidebarMenu>
				)}
			</For>
		</SidebarContent>
	)
}
