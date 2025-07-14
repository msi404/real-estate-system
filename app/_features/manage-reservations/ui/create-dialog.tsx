'use client'
import { Formity, type OnReturn, OnYield } from '@formity/react'
import type { FC } from 'react'
import { useCallback, useState } from 'react'

import type { Status } from '@/features/manage-reservations/models'
import {
	type Params,
	schema,
	type Values
} from '@/features/manage-reservations/ui'
import { Icon } from '@/shared/kit'
import { AnimatedHeight } from '@/shared/kit/animated-height'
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
	const [status, setStatus] = useState<Status>({
		type: 'formity',
		submitting: false,
		moving: false
	})

	const onYield = useCallback<OnYield<Values>>((output) => {
		// setStatus({ type: 'formity', moving: false, submitting: true })
		console.log(output)
	}, [])

	const onReturn = useCallback<OnReturn<Values>>(async (output) => {
		setStatus({ type: 'formity', moving: false, submitting: true })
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
				<AnimatedHeight>
					<Formity<Values, object, Params>
						schema={schema}
						// eslint-disable-next-line @typescript-eslint/ban-ts-comment
						//@ts-expect-error
						params={{ status, onChangeStatus: (status) => setStatus(status) }}
						onReturn={onReturn}
						onYield={onYield}
					/>
				</AnimatedHeight>
			</DialogContent>
		</Dialog>
	)
}
