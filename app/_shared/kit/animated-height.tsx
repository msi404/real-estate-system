'use client'
import { motion } from 'motion/react'
import { ReactNode, useLayoutEffect, useRef, useState } from 'react'

interface AnimatedHeightProps {
	children: ReactNode
	className?: string
	style?: React.CSSProperties
}

export function AnimatedHeight({
	children,
	className,
	style
}: AnimatedHeightProps) {
	const ref = useRef<HTMLDivElement>(null)
	const [height, setHeight] = useState<string | number>('auto')
	const [isFirstRender, setIsFirstRender] = useState(true)

	// Store previous children to detect changes
	const prevChildrenRef = useRef(children)

	useLayoutEffect(() => {
		if (ref.current) {
			// On first render, set height to auto
			if (isFirstRender) {
				setHeight('auto')
				setIsFirstRender(false)
			} else {
				// When children change, animate from previous height to new height
				const prevHeight = ref.current.offsetHeight
				setHeight(prevHeight)
				// Wait for the next frame to measure new height
				requestAnimationFrame(() => {
					if (ref.current) {
						setHeight(ref.current.scrollHeight + 'px')
					}
				})
			}
		}
		prevChildrenRef.current = children
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [children])

	// After animation, set height to auto for responsiveness
	const handleTransitionEnd = () => {
		setHeight('auto')
	}

	return (
		<motion.div
			animate={{ height }}
			initial={false}
			transition={{ duration: 0.3, ease: 'easeInOut' }}
			style={{ overflow: 'hidden', ...style }}
			className={className}
			onAnimationComplete={handleTransitionEnd}
		>
			<div ref={ref}>{children}</div>
		</motion.div>
	)
}
