'use client'
import {
	Formity,
	type OnReturn,
	type OnYield,
	type State
} from '@formity/react'
import Image from 'next/image'
import { useCallback, useMemo, useState } from 'react'

import type { Status } from '@/features/manage-reservations/models'
import {
	type Params,
	schema,
	type Values
} from '@/features/manage-reservations/ui'
import { BACKGROUND } from '@/shared/assets'
import { Container, Icon } from '@/shared/kit'

function getInitialState(): State | undefined {
	const state = localStorage.getItem('state')
	if (state) return JSON.parse(state)
	return undefined
}

export const CreateReservationPage = () => {
	const initialState = useMemo(() => getInitialState(), [])

	const [status, setStatus] = useState<Status>({
		type: 'formity',
		submitting: false,
		moving: false
	})

	const onYield = useCallback<OnYield<Values>>((output) => {
		console.log(output)
	}, [])

	const onReturn = useCallback<OnReturn<Values>>(async (output) => {
		setStatus({ type: 'formity', moving: false, submitting: true })
		console.log(output)
		setStatus({ type: 'end' })
	}, [])
	return (
		<div className="grid min-h-svh lg:grid-cols-3">
			<div className="flex flex-col gap-12 p-6 md:p-10 col-span-2">
				<div className="flex justify-center items-center gap-4">
					<div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
						<Icon name="GalleryVerticalEnd" className="size-4" />
					</div>
					<h1 className="font-extrabold text-2xl text-center">
						انشاء استمارة حجز
					</h1>
				</div>
				<Container className="flex flex-col items-center flex-1">
					<div className="w-full max-w-xl">
						<Formity<Values, object, Params>
							schema={schema}
							// eslint-disable-next-line @typescript-eslint/ban-ts-comment
							//@ts-expect-error
							params={{ status, onChangeStatus: (status) => setStatus(status) }}
							onReturn={onReturn}
							onYield={onYield}
							initialState={initialState}
						/>
					</div>
				</Container>
			</div>
			<div className="relative hidden bg-muted lg:block">
				<div className="flex flex-col justify-center items-center gap-2 md:justify-start h-full w-full">
					<div className="relative w-full h-full flex items-center justify-center rounded-md text-primary-foreground">
						<Image
							fill
							src={BACKGROUND.default.src}
							alt="Logo"
							className="object-cover "
						/>
					</div>
				</div>
			</div>
		</div>
	)
}
