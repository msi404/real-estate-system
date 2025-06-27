'use client'
import Image from 'next/image'
import { redirect } from 'next/navigation'
import { useEffect } from 'react'

import { LoginForm } from '@/features/login/ui'
import { BACKGROUND } from '@/shared/assets'
import { Container } from '@/shared/kit'
import { useAppSelector } from '@/shared/lib'
import { selectToken } from '@/shared/lib/features/auth-slice'
export const LoginPage = () => {
	const token = useAppSelector(selectToken)

	useEffect(() => {
		if (token) {
			redirect('/')
		}
	}, [token])

	return (
		<div className="grid min-h-svh lg:grid-cols-2">
			<div className="flex flex-col gap-4 p-6 md:p-10">
				<Container className="flex flex-col flex-1 items-center justify-center">
					<div className="w-full max-w-xs">
						<LoginForm />
					</div>
					<div className="flex justify-center gap-2 md:justify-start translate-y-40">
						<div className="flex items-center justify-center rounded-md text-primary-foreground">
							<div>LOGO</div>
						</div>
						<span className="text-slate-400">Powered By</span>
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
							className="object-cover"
						/>
					</div>
				</div>
			</div>
		</div>
	)
}
