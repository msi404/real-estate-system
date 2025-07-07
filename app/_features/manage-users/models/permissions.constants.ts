import * as Icons from 'lucide-react'

type SidebarItem = {
	title: string
	uri: string
	icon: keyof typeof Icons
}

export const SIDEBAR_ITEMS: SidebarItem[] = [
	{
		title: 'المصارف',
		uri: '/',
		icon: 'Landmark'
	},
	{
		title: 'الاحياء',
		uri: '/contracts',
		icon: 'Building2'
	},
	{
		title: 'الحالات',
		uri: '/reservations',
		icon: 'ClipboardMinus'
	},
	{
		title: 'العقود',
		uri: '/units',
		icon: 'File'
	},
	{
		title: 'القوالب',
		uri: '/payment-templates',
		icon: 'GalleryHorizontalEnd'
	},
	{
		title: 'الصلاحيات',
		uri: '/contracts-settings',
		icon: 'Lock'
	},
	{
		title: 'مجاميع الصلاحيات',
		uri: '/contracts-settings',
		icon: 'BookLock'
	},
	{
		title: 'الخدمات',
		uri: '/contracts-settings',
		icon: 'HandPlatter'
	},
	{
		title: 'الوحدات',
		uri: '/contracts-settings',
		icon: 'House'
	},
	{
		title: 'المستخدمين',
		uri: '/contracts-settings',
		icon: 'Users'
	},
	{
		title: 'المناطق',
		uri: '/contracts-settings',
		icon: 'Grid2x2'
	},
	{
		title: 'انواع المناطق',
		uri: '/contracts-settings',
		icon: 'Component'
	},
	{
		title: 'المرافق',
		uri: '/contracts-settings',
		icon: 'Blocks'
	},
	{
		title: 'المجمع السكني',
		uri: '/contracts-settings',
		icon: 'Blocks'
	}
]
