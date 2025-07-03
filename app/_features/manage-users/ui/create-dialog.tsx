'use client'
import type { FC } from 'react'

import { useCreateUser } from '@/features/manage-users/models'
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

const roles: { value: string | number; label: string }[] = [
	{ value: 0, label: 'مسؤول' },
	{ value: 1, label: 'مستخدم' }
]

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
	} = useCreateUser()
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
					<DialogTitle>اضافة مستخدم</DialogTitle>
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
											disabled={isLoading}
											label="الاسم الاول"
										/>
									)}
								</Field>
								<Field name="middleName">
									{({ Field: TextField }) => (
										<TextField
											placeholder="الاسم الاوسط"
											disabled={isLoading}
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
											disabled={isLoading}
											label="اسم العائلة"
										/>
									)}
								</Field>
								<Field name="phoneNumber">
									{({ Field: TextField }) => (
										<TextField
											placeholder="رقم الهاتف"
											disabled={isLoading}
											label="رقم الهاتف"
										/>
									)}
								</Field>
							</div>
							<div className="flex-col flex items-start md:flex-row md:justify-between gap-3">
								<Field name="role">
									{({ SelectField }) => (
										<SelectField
											options={roles}
											placeholder="دور"
											disabled={isLoading}
											label="دور"
										/>
									)}
								</Field>
								<Field name="email">
									{({ Field: TextField }) => (
										<TextField
											type="email"
											placeholder="البريد الالكتروني"
											disabled={isLoading}
											label="البريد الالكتروني"
										/>
									)}
								</Field>
							</div>
							<div className="flex-col flex items-start md:flex-row">
								<Field name="password">
									{({ SecureField }) => (
										<SecureField
											placeholder="********"
											disabled={isLoading}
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
								<Submit label="انشاء" />
							</DialogFooter>
						</div>
					</Form>
				</form>
			</DialogContent>
		</Dialog>
	)
}
