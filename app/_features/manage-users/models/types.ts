import type { UpdateUserForm } from '@/shared/api'

export interface UpdateUserFormWithId extends UpdateUserForm {
	id: number
}
