'use client'
import type { FC } from 'react'
import { RotatingLines } from 'react-loader-spinner'

export const Spinner: FC = () => {
	return (
		<div className="text-foreground">
			<RotatingLines
				width="50px"
				strokeColor="currentColor"
				ariaLabel="three-dots-loading"
			/>
		</div>
	)
}
