import * as Icons from 'lucide-react'

type SidebarItem = {
	title: string
	uri: string
	icon: keyof typeof Icons
}

export const SIDEBAR_ITEMS: SidebarItem[] = [
	{
		title: 'المصارف',
		uri: '/banks',
		icon: 'Landmark'
	},
	{
		title: 'الاحياء',
		uri: '/blocks',
		icon: 'Building2'
	},
	{
		title: 'الحالات',
		uri: '/stats',
		icon: 'ClipboardMinus'
	},
	{
		title: 'العقود',
		uri: '/contracts',
		icon: 'File'
	},
	{
		title: 'القوالب',
		uri: '/templates',
		icon: 'GalleryHorizontalEnd'
	},
	{
		title: 'الصلاحيات',
		uri: '/permissions',
		icon: 'Lock'
	},
	{
		title: 'مجاميع الصلاحيات',
		uri: '/permissions-groups',
		icon: 'BookLock'
	},
	{
		title: 'الخدمات',
		uri: '/services',
		icon: 'HandPlatter'
	},
	{
		title: 'الوحدات',
		uri: '/units',
		icon: 'House'
	},
	{
		title: 'المستخدمين',
		uri: '/users',
		icon: 'Users'
	},
	{
		title: 'المناطق',
		uri: '/zones',
		icon: 'Grid2x2'
	},
	{
		title: 'انواع المناطق',
		uri: '/zones-types',
		icon: 'Component'
	},
	{
		title: 'المرفقات',
		uri: '/attachments',
		icon: 'Paperclip'
	},
	{
		title: 'المجمع السكني',
		uri: '/resident-complex',
		icon: 'Grid3x3'
	},
	{
		title: 'نماذج الدفع',
		uri: '/payments-templates',
		icon: 'WalletCards'
	},
	{
		title: 'الحسابات',
		uri: '/accounts',
		icon: 'NotepadText'
	}
]
