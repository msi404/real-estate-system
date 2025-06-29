'use client'
import { redirect, usePathname } from 'next/navigation'
import { type FC, Fragment, type ReactNode, useEffect, useState } from 'react'

import { Spinner } from '@/shared/kit'
import { useAppSelector } from '@/shared/lib'
import { selectToken } from '@/shared/lib/features/auth-slice'

type ProtectedProps = {
	children: ReactNode
}

export const Protected: FC<ProtectedProps> = ({ children }) => {
	const token = useAppSelector(selectToken)
	const pathname = usePathname()
	const [checked, setChecked] = useState(false)

	useEffect(() => {
		const user = localStorage.getItem('user')

		if ((!user || !token) && pathname !== '/login') {
			console.warn('[Protected] Redirecting to login...')
			redirect('/login')
		}
		if (user && token) {
			setChecked(true)
		}
	}, [pathname, token])

	if (!checked && pathname !== '/login') {
		return (
			<div className="mx-auto gap-4 w-screen h-screen border flex flex-col items-center justify-center">
				<Spinner />
				التحقق من المصادقة...
			</div>
		)
	}

	return <Fragment>{children}</Fragment>
}
