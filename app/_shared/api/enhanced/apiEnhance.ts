import { api } from '@/shared/api/appApi'

const extendedApi = api.enhanceEndpoints({
	addTagTypes: ['ContractsSettings'],
	endpoints: {
		getApiContractsettings: {
			providesTags: ['ContractsSettings']
		},
		postApiContractsettings: {
			invalidatesTags: ['ContractsSettings']
		},
		patchApiContractsettingsById: {
			invalidatesTags: ['ContractsSettings']
		}
	}
})

export const {
	usePostApiContractsettingsMutation,
	usePatchApiContractsettingsByIdMutation,
	useGetApiContractsettingsQuery
} = extendedApi
