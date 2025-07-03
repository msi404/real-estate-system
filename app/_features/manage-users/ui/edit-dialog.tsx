'use client'
import type { Dispatch, FC, SetStateAction } from 'react'

import {
	type UpdateUserFormWithId,
	useUpdateUser
} from '@/features/manage-users/models'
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
	item: UpdateUserFormWithId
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
	} = useUpdateUser(item, setIsDialogOpen)

	return (
		<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
			<DialogContent>
				<DialogHeader className="mb-6">
					<DialogTitle>تعديل مستخدم</DialogTitle>
					<DialogDescription>مستخدم او مدخل بيانات او مسؤول</DialogDescription>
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
								<Field name="firstName">
									{({ Field: TextField }) => (
										<TextField
											placeholder="الاسم الاول"
											disabled={isLoadingUpdate}
											label="الاسم الاول"
										/>
									)}
								</Field>
								<Field name="middleName">
									{({ Field: TextField }) => (
										<TextField
											placeholder="الاسم الاوسط"
											disabled={isLoadingUpdate}
											label="الاسم الاوسط"
										/>
									)}
								</Field>
							</div>
							<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
								<Field name="lastName">
									{({ Field: TextField }) => (
										<TextField
											placeholder="اسم العائلة"
											disabled={isLoadingUpdate}
											label="اسم العائلة"
										/>
									)}
								</Field>
								<Field name="phoneNumber">
									{({ Field: TextField }) => (
										<TextField
											placeholder="رقم الهاتف"
											disabled={isLoadingUpdate}
											label="رقم الهاتف"
										/>
									)}
								</Field>
							</div>
							<div className="flex-col flex items-start md:flex-row">
								<Field name="password">
									{({ SecureField }) => (
										<SecureField
											placeholder="********"
											disabled={isLoadingUpdate}
											label="كلمة المرور"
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
