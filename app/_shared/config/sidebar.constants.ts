import * as Icons from 'lucide-react'

import type { Subjects } from '@/shared/config/ability'

type SidebarItem = {
	title: string
	url: string
	icon: keyof typeof Icons
	subject: Subjects
}

type SidebarGroup = {
	title: string
	icon?: keyof typeof Icons
	items: SidebarItem[]
	collapsible?: boolean
}

export const SIDEBAR_ITEMS: SidebarGroup[] = [
	{
		title: 'الرئيسية',
		items: [
			{
				title: 'الرئيسية',
				url: '/',
				icon: 'Home',
				subject: 'HomePage'
			}
		]
	},
	{
		title: 'إدارة العقود',
		items: [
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
				title: 'نماذج الدفع',
				url: '/payment-templates',
				icon: 'CreditCard',
				subject: 'PaymentTemplatesPage'
			},
			{
				title: 'اعدادات العقود',
				url: '/contracts-settings',
				icon: 'Settings',
				subject: 'ContractsSettingsPage'
			}
		]
	},
	{
		title: 'الإدارة',
		items: [
			{
				title: 'المصارف',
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
	},
	{
		title: 'التقارير',
		collapsible: true,
		icon: 'ChartColumn',
		items: [
			{
				title: 'تقرير العقود',
				url: '/contracts-report',
				icon: 'ChartColumn',
				subject: 'ContractsReportPage'
			},
			{
				title: 'تقرير الحجز',
				url: '/reservations-report',
				icon: 'ChartColumn',
				subject: 'ReservationsReportPage'
			},
			{
				title: 'تقرير الوحدات',
				url: '/permissions',
				icon: 'ChartColumn',
				subject: 'PermissionsPage'
			},
			{
				title: 'تقرير الدفعات',
				url: '/permissions',
				icon: 'ChartColumn',
				subject: 'PermissionsPage'
			}
		]
	},
	{
		title: 'القيود المحاسبية',
		collapsible: true,
		icon: 'Calculator',
		items: [
			{
				title: 'سندات قبض',
				url: '/banks',
				icon: 'Calculator',
				subject: 'BanksPage'
			},
			{
				title: 'سندات دفع',
				url: '/users',
				icon: 'Calculator',
				subject: 'UsersPage'
			},
			{
				title: 'قيود محاسبية',
				url: '/permissions',
				icon: 'Calculator',
				subject: 'PermissionsPage'
			}
		]
	}
]
