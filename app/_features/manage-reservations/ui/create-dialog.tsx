'use client'
import { Formity, type OnReturn, OnYield } from '@formity/react'
import type { FC } from 'react'
import { useCallback, useState } from 'react'

import type { Status } from '@/features/manage-reservations/models'
import { schema, type Values } from '@/features/manage-reservations/ui'
import { Icon } from '@/shared/kit'
import {
	Button,
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	Separator
} from '@/shared/ui'

export const CreateDialog: FC = () => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [status, setStatus] = useState<Status>({
		type: 'formity',
		submitting: false
	})

	const onYield = useCallback<OnYield<Values>>((output) => {
		console.log(output)
	}, [])

	const onReturn = useCallback<OnReturn<Values>>(async (output) => {
		setStatus({ type: 'formity', submitting: true })
		console.log(output)
		setStatus({ type: 'end' })
	}, [])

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
				<Formity<Values>
					schema={schema}
					onReturn={onReturn}
					onYield={onYield}
				/>
				<Separator className=" absolute hidden md:block md:bottom-24 left-0 right-0" />
			</DialogContent>
		</Dialog>
	)
}
