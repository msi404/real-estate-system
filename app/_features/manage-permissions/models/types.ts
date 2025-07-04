import { type UpdatePermissionForm } from '@/shared/api'

export interface UpdatePermissionFormWithId extends UpdatePermissionForm {
	id: number
}
