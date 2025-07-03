import { type UpdateBankForm } from '@/shared/api'

export interface UpdateBankFormWithId extends UpdateBankForm {
	id: number
}
