'use client'
import type { FC } from 'react'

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
	Input,
	Label,
	Separator
} from '@/shared/ui'

export const CreateDialog: FC = () => {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button>
					<Icon name="SquarePen" />
					حجز وحدة سكنية
				</Button>
			</DialogTrigger>

			<DialogContent>
				<DialogHeader className="mb-6">
					<DialogTitle>حجز وحدة سكنية</DialogTitle>
					<DialogDescription>
						اضافة استمارة حجز وحدة متاحة للبيع
					</DialogDescription>
				</DialogHeader>
				<Separator className="absolute top-20" />
				<div className="grid gap-4">
					<div className="grid gap-3">
						<Label htmlFor="name-1">Name</Label>
						<Input id="name-1" name="name" defaultValue="Pedro Duarte" />
					</div>
					<div className="grid gap-3">
						<Label htmlFor="username-1">Username</Label>
						<Input id="username-1" name="username" defaultValue="@peduarte" />
					</div>
				</div>
				<Separator className=" absolute hidden md:block md:bottom-20" />
				<DialogFooter className="mt-6">
					<DialogClose asChild>
						<Button variant="outline">Cancel</Button>
					</DialogClose>
					<Button type="submit">Save changes</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
