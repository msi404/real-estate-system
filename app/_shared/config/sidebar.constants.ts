import * as Icons from 'lucide-react'

import type { Subjects } from '@/shared/config/ability'

type SidebarItem = {
	title: string
	url: string
	icon: keyof typeof Icons
	subject: Subjects
}

export const SIDEBAR_ITEMS: SidebarItem[] = [
	{
		title: 'الرئيسية',
		url: '/',
		icon: 'Home',
		subject: 'HomePage'
	},
	{
		title: 'العقود',
		url: '/contracts',
		icon: 'File',
		subject: 'ContractsPage'
	},
	{
		title: 'استمارة حجز',
		url: '/reservations',
		icon: 'FilePenLine',
		subject: 'ReservationsPage'
	},
	{
		title: 'الوحدات',
		url: '/units',
		icon: 'Key',
		subject: 'UnitsPage'
	},
	{
		title: 'اعدادات العقود',
		url: '/contracts-settings',
		icon: 'Settings',
		subject: 'ContractsSettingsPage'
	},
	{
		title: 'البنوك',
		url: '/banks',
		icon: 'Landmark',
		subject: 'BanksPage'
	},
	{
		title: 'المستخدمين',
		url: '/users',
		icon: 'Users',
		subject: 'UsersPage'
	},
	{
		title: 'الصلاحيات',
		url: '/permissions',
		icon: 'Lock',
		subject: 'PermissionsPage'
	}
]
