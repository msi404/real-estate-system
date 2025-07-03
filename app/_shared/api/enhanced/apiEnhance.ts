import { api } from '@/shared/api/appApi'

const extendedApi = api.enhanceEndpoints({
	addTagTypes: ['ContractsSettings', 'Banks'],
	endpoints: {
		getApiBanks: {
			providesTags: ['Banks']
		},
		postApiBanks: {
			invalidatesTags: ['Banks']
		},
		patchApiBanksById: {
			invalidatesTags: ['Banks']
		},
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
	useGetApiContractsettingsQuery,
	usePostApiBanksMutation,
	useGetApiBanksQuery,
	usePatchApiBanksByIdMutation
} = extendedApi
