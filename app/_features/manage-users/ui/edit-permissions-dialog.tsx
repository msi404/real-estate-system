'use client'
import { Match, Switch } from '@kudojs/toolbox'
import { DialogClose } from '@radix-ui/react-dialog'
import type { Dispatch, FC, SetStateAction } from 'react'
import { useState } from 'react'

import {
	SIDEBAR_ITEMS,
	useUpdateUserPermissions
} from '@/features/manage-users/models'
import {
	ManageAccountsForm,
	ManageAttachmentsForm,
	ManageBanksForm,
	ManageBlocksForm,
	ManageComplexForm,
	ManageContractsForm,
	ManagePaymentsTemplatesForm,
	ManagePermissionsForm,
	ManagePermissionsGroupsForm,
	ManageServicesForm,
	ManageStatsForm,
	ManageTemplatesForm,
	ManageUnitsForm,
	ManageUsersForm,
	ManageZonesForm,
	ManageZonesTypesForm,
	PermissionsSidebar
} from '@/features/manage-users/ui'
import type { PutApiUserByIdPermissionsApiArg } from '@/shared/api'
import {
	Button,
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	SidebarProvider
} from '@/shared/ui'

export const EditPermissionsDialog: FC<{
	item: PutApiUserByIdPermissionsApiArg
	isDialogOpen: boolean
	setIsDialogOpen: Dispatch<SetStateAction<boolean>>
}> = ({ item, setIsDialogOpen, isDialogOpen }) => {
	const { form } = useUpdateUserPermissions(item, setIsDialogOpen)

	const [selectedSidebarItem, setSelectedSidebarItem] = useState(
		SIDEBAR_ITEMS[0]
	)

	return (
		<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
			<DialogContent className="p-0 flex mb-0">
				<SidebarProvider defaultOpen>
					<PermissionsSidebar
						selectedSidebarItem={selectedSidebarItem}
						onSelect={setSelectedSidebarItem}
					/>
					<form
						onSubmit={(e) => {
							e.preventDefault()
							e.stopPropagation()
							form.handleSubmit()
						}}
					>
						<form.AppForm>
							<div className="flex flex-col md:w-[400px] px-4 pt-10">
								<DialogHeader className="mb-6">
									<DialogTitle>تعديل صلاحيات المستخدم</DialogTitle>
									<DialogDescription>
										مستخدم او مدخل بيانات او مسؤول
									</DialogDescription>
								</DialogHeader>
								<Switch>
									<Match when={selectedSidebarItem.uri === '/banks'}>
										<ManageBanksForm title="المصارف" form={form} />
									</Match>
									<Match when={selectedSidebarItem.uri === '/blocks'}>
										<ManageBlocksForm title="الاحياء" form={form} />
									</Match>
									<Match when={selectedSidebarItem.uri === '/stats'}>
										<ManageStatsForm title="الحالات" form={form} />
									</Match>
									<Match when={selectedSidebarItem.uri === '/contracts'}>
										<ManageContractsForm title="العقود" form={form} />
									</Match>
									<Match when={selectedSidebarItem.uri === '/templates'}>
										<ManageTemplatesForm title="القوالب" form={form} />
									</Match>
									<Match when={selectedSidebarItem.uri === '/permissions'}>
										<ManagePermissionsForm title="الصلاحيات" form={form} />
									</Match>
									<Match
										when={selectedSidebarItem.uri === '/permissions-groups'}
									>
										<ManagePermissionsGroupsForm
											title="مجاميع الصلاحيات"
											form={form}
										/>
									</Match>
									<Match when={selectedSidebarItem.uri === '/services'}>
										<ManageServicesForm title="الخدمات" form={form} />
									</Match>
									<Match when={selectedSidebarItem.uri === '/units'}>
										<ManageUnitsForm title="الوحدات" form={form} />
									</Match>
									<Match when={selectedSidebarItem.uri === '/users'}>
										<ManageUsersForm title="المستخدمين" form={form} />
									</Match>
									<Match when={selectedSidebarItem.uri === '/zones'}>
										<ManageZonesForm title="المناطق" form={form} />
									</Match>
									<Match when={selectedSidebarItem.uri === '/zones-types'}>
										<ManageZonesTypesForm title="انواع المناطق" form={form} />
									</Match>
									<Match when={selectedSidebarItem.uri === '/attachments'}>
										<ManageAttachmentsForm title="المرفقات" form={form} />
									</Match>
									<Match when={selectedSidebarItem.uri === '/resident-complex'}>
										<ManageComplexForm title="المجمع السكني" form={form} />
									</Match>
									<Match
										when={selectedSidebarItem.uri === '/payments-templates'}
									>
										<ManagePaymentsTemplatesForm
											title="نماذج الدفع"
											form={form}
										/>
									</Match>
									<Match when={selectedSidebarItem.uri === '/accounts'}>
										<ManageAccountsForm title="الحسابات" form={form} />
									</Match>
								</Switch>
								<DialogFooter className="my-12 self-start">
									<form.SubscribeButton label="حفظ" />
									<DialogClose asChild>
										<Button variant="outline">الغاء</Button>
									</DialogClose>
								</DialogFooter>
							</div>
						</form.AppForm>
					</form>
				</SidebarProvider>
			</DialogContent>
		</Dialog>
	)
}
