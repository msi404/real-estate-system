'use client'
import { Match, Switch } from '@kudojs/toolbox'
import type { Dispatch, FC, SetStateAction } from 'react'
import { useState } from 'react'

import {
	SIDEBAR_ITEMS,
	type UpdateUserFormWithId,
	useUpdateUserPermissions
} from '@/features/manage-users/models'
import {
	ManageBanksForm,
	ManageBlocksForm,
	PermissionsSidebar
} from '@/features/manage-users/ui'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	SidebarProvider
} from '@/shared/ui'

export const EditPermissionsDialog: FC<{
	item: UpdateUserFormWithId
	isDialogOpen: boolean
	setIsDialogOpen: Dispatch<SetStateAction<boolean>>
}> = ({ item, setIsDialogOpen, isDialogOpen }) => {
	const { form } = useUpdateUserPermissions(item, setIsDialogOpen)

	const [selectedSidebarItem, setSelectedSidebarItem] = useState(
		SIDEBAR_ITEMS[0]
	)

	return (
		<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
			<DialogContent className="p-0 flex md:overflow-hidden">
				<SidebarProvider defaultOpen>
					<PermissionsSidebar
						selectedSidebarItem={selectedSidebarItem}
						onSelect={setSelectedSidebarItem}
					/>
					<div className="flex flex-col md:w-[400px] px-4 pt-10 border">
						<DialogHeader className="mb-6">
							<DialogTitle>تعديل صلاحيات المستخدم</DialogTitle>
							<DialogDescription>
								مستخدم او مدخل بيانات او مسؤول
							</DialogDescription>
						</DialogHeader>
						<Switch>
							<Match when={selectedSidebarItem.uri === '/'}>
								<ManageBanksForm title="المصارف" form={form} />
							</Match>
							<Match when={selectedSidebarItem.uri === '/contracts'}>
								<ManageBlocksForm title="الاحياء" form={form} />
							</Match>
						</Switch>
					</div>
				</SidebarProvider>
			</DialogContent>
		</Dialog>
	)
}
