import type { LucideProps } from 'lucide-react'
import * as Icons from 'lucide-react'
import { type FC } from 'react'

interface IconProps extends LucideProps {
	name: keyof typeof Icons
}

export const Icon: FC<IconProps> = ({ name, ...props }) => {
	const IconComponent = Icons[name] as FC<LucideProps>

	return <IconComponent {...props} />
}
