'use client'
import { Match, Show, Switch } from '@kudojs/toolbox'
import Avvvatars from 'avvvatars-react'
import type { FC } from 'react'
import { toast } from 'sonner'

import { Icon } from '@/shared/kit'
import { useAppDispatch, useAppSelector } from '@/shared/lib'
import { logout, selectUser } from '@/shared/lib/features/auth-slice'
import {
	Avatar,
	AvatarFallback,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar
} from '@/shared/ui'

export const AppSettings: FC = () => {
	const dispatch = useAppDispatch()
	const user = useAppSelector(selectUser)
	const { isMobile } = useSidebar()

	const onLogoutClick = () => {
		dispatch(logout())
		toast.success('تم تسجيل الخروج بنجاح.')
	}

	return (
		<SidebarMenu>
			<SidebarMenuItem className="h-16">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<SidebarMenuButton
							size="lg"
							className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
						>
							<Avatar className="h-8 w-8 rounded-lg">
								<Show
									when={user.userName !== null}
									fallback={
										<AvatarFallback>
											<Avvvatars value="Rowad" />
										</AvatarFallback>
									}
								>
									<Avvvatars value={user.userName!} />
								</Show>
							</Avatar>
							<div className="grid flex-1 text-right text-sm leading-tight">
								<span className="truncate font-semibold">
									{user.fullname?.toUpperCase()}
								</span>
								<Switch>
									<Match when={user.role === 0}>
										<span className="truncate text-xs">المسؤول</span>
									</Match>
									<Match when={user.role === 10}>
										<span className="truncate text-xs">الكاتب</span>
									</Match>
									<Match when={user.role === 12}>
										<span className="truncate text-xs">المدقق</span>
									</Match>
								</Switch>
							</div>
							<Icon name="ChevronsUpDown" className="ml-auto size-4" />
						</SidebarMenuButton>
					</DropdownMenuTrigger>
					<DropdownMenuContent
						className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
						side={isMobile ? 'bottom' : 'right'}
						align="end"
						sideOffset={4}
					>
						<DropdownMenuLabel className="p-0 font-normal">
							<div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
								<Avatar className="h-8 w-8 rounded-lg">
									<Show
										when={user.userName !== null}
										fallback={
											<AvatarFallback className="rounded-lg">
												<Avvvatars value="Tatweer" />
											</AvatarFallback>
										}
									>
										<Avvvatars value={user.userName!} />
									</Show>
								</Avatar>
								<div className="grid flex-1 text-left text-sm leading-tight">
									<span className="truncate font-semibold">
										{user.userName?.toUpperCase()}
									</span>
									<span className="truncate text-xs">{user?.userName}</span>
								</div>
							</div>
						</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuItem onClick={onLogoutClick}>
							<Icon name="LogOut" />
							تسجيل الخروج
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</SidebarMenuItem>
		</SidebarMenu>
	)
}
