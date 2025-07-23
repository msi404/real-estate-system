import { AbilityBuilder, createMongoAbility, MongoAbility } from '@casl/ability'

import type { AuthState as User } from '@/shared/lib/features/auth-slice'
export type Actions = 'manage' | 'create' | 'read' | 'update' | 'delete'
export type Subjects =
	| 'HomePage'
	| 'ContractsPage'
	| 'CutomersPage'
	| 'ReservationsPage'
	| 'UnitsPage'
	| 'ContractsSettingsPage'
	| 'BanksPage'
	| 'UsersPage'
	| 'PermissionsPage'
	| 'PaymentTemplatesPage'
	| 'ContractsReportPage'
	| 'ReservationsReportPage'
	| 'all'

export type AppAbility = MongoAbility<[Actions, Subjects]>

export const defineAbilitiesFor = (user: User) => {
	const { can, cannot, build } = new AbilityBuilder<AppAbility>(
		createMongoAbility
	)

	if (user.role === 104) {
		cannot('create', 'HomePage')
	}
	if (user.role === 0) {
		can('manage', 'all')
	}

	return build()
}
