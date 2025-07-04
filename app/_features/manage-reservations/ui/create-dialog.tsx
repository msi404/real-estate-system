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
	Separator
} from '@/shared/ui'

export const CreateDialog: FC = () => {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button>
					<Icon name="SquarePen" />
					اضافة استمارة حجز
				</Button>
			</DialogTrigger>

			<DialogContent>
				<DialogHeader className="mb-6">
					<DialogTitle>استمارة حجز</DialogTitle>
					<DialogDescription>استمارة حجز وحدة سكنية</DialogDescription>
				</DialogHeader>
				<Separator className="absolute top-20" />
				<Separator className=" absolute hidden md:block md:bottom-20 left-0 right-0" />
				<DialogFooter className="mt-6">
					<DialogClose asChild>
						<Button variant="outline">الغاء</Button>
					</DialogClose>
					<Button>التالي</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
