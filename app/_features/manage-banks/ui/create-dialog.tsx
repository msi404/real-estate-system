'use client'
import type { FC } from 'react'

import { useCreateBank } from '@/features/manage-banks/models'
import { Icon } from '@/shared/kit'
import {
	Button,
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	Separator
} from '@/shared/ui'

export const CreateDialog: FC = () => {
	const {
		form: {
			handleSubmit: onSubmit,
			AppForm: Form,
			AppField: Field,
			SubscribeButton: Submit
		},
		isLoading,
		isDialogOpen,
		setIsDialogOpen
	} = useCreateBank()
	return (
		<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
			<DialogTrigger asChild>
				<Button>
					<Icon name="SquarePen" />
					اضافة
				</Button>
			</DialogTrigger>

			<DialogContent>
				<DialogHeader className="mb-6">
					<DialogTitle>اضافة مصرف</DialogTitle>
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
											disabled={isLoading}
											label="الاسم"
										/>
									)}
								</Field>
								<Field name="accountNumber">
									{({ Field: TextField }) => (
										<TextField
											type="number"
											label="رقم الحساب"
											placeholder="رقم الحساب"
											disabled={isLoading}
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
											disabled={isLoading}
										/>
									)}
								</Field>
							</div>
							<Separator className=" absolute hidden md:block md:bottom-20 left-0 right-0" />
							<DialogFooter className="mt-6">
								<DialogClose asChild>
									<Button variant="outline">الغاء</Button>
								</DialogClose>
								<Submit label="انشاء" />
							</DialogFooter>
						</div>
					</Form>
				</form>
			</DialogContent>
		</Dialog>
	)
}
