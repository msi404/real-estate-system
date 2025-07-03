import type { UpdateContractSettingCommand } from '@/shared/api'

export interface UpdateContractSettingCommandWithId
	extends UpdateContractSettingCommand {
	id: number
}
