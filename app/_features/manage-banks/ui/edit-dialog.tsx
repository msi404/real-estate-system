'use client'
import type { Dispatch, FC, SetStateAction } from 'react'

import { useUpdateBank } from '@/features/manage-banks/models'
import type { UpdateUserForm } from '@/shared/api'
import {
	Button,
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	Separator
} from '@/shared/ui'

export const EditDialog: FC<{
	item: UpdateUserForm & { id: number }
	isDialogOpen: boolean
	setIsDialogOpen: Dispatch<SetStateAction<boolean>>
}> = ({ item, setIsDialogOpen, isDialogOpen }) => {
	const {
		form: {
			handleSubmit: onSubmit,
			AppForm: Form,
			AppField: Field,
			SubscribeButton: Submit
		},
		isLoadingUpdate
	} = useUpdateBank(item, setIsDialogOpen)

	return (
		<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
			<DialogContent>
				<DialogHeader className="mb-6">
					<DialogTitle>تعديل مصرف</DialogTitle>
					<DialogDescription>مصرف مركزي لاضافة وتوديع قيود</DialogDescription>
				</DialogHeader>
				<Separator className="absolute top-20" />
				<form
					className="flex flex-col gap-6"
					onSubmit={(e) => {
						e.preventDefault()
						e.stopPropagation()
						onSubmit()
					}}
				>
					<Form>
						<div className="grid gap-4">
							<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
								<Field name="name">
									{({ Field: TextField }) => (
										<TextField
											placeholder="الاسم"
											disabled={isLoadingUpdate}
											label="الاسم"
										/>
									)}
								</Field>
								<Field name="accountNumber">
									{({ Field: TextField }) => (
										<TextField
											label="رقم الحساب"
											placeholder="رقم الحساب"
											disabled={isLoadingUpdate}
										/>
									)}
								</Field>
							</div>
							<div className="flex-col flex items-start md:flex-row">
								<Field name="accountName">
									{({ Field: TextField }) => (
										<TextField
											label="اسم الحساب"
											placeholder="اسم الحساب"
											disabled={isLoadingUpdate}
										/>
									)}
								</Field>
							</div>
							<Separator className=" absolute hidden md:block md:bottom-20 left-0 right-0" />
							<DialogFooter className="mt-6">
								<DialogClose asChild>
									<Button variant="outline">الغاء</Button>
								</DialogClose>
								<Submit label="تعديل" />
							</DialogFooter>
						</div>
					</Form>
				</form>
			</DialogContent>
		</Dialog>
	)
}
