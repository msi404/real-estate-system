import { api } from '@/shared/api/appApi'

const extendedApi = api.enhanceEndpoints({
	addTagTypes: ['ContractsSettings', 'Banks', 'Users', 'Permissions'],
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
		},
		getApiUser: {
			providesTags: ['Users']
		},
		postApiUser: {
			invalidatesTags: ['Users']
		},
		patchApiUserById: {
			invalidatesTags: ['Users']
		},
		getApiPermission: {
			providesTags: ['Permissions']
		},
		patchApiPermissionById: {
			invalidatesTags: ['Permissions']
		},
		putApiUserByIdPermissions: {
			invalidatesTags: ['Users']
		}
	}
})

export const {
	usePostApiContractsettingsMutation,
	usePatchApiContractsettingsByIdMutation,
	useGetApiContractsettingsQuery,
	usePostApiBanksMutation,
	useGetApiBanksQuery,
	usePatchApiBanksByIdMutation,
	useGetApiUserQuery,
	usePostApiUserMutation,
	usePatchApiUserByIdMutation,
	useGetApiPermissionQuery,
	usePatchApiPermissionByIdMutation,
	usePutApiUserByIdPermissionsMutation
} = extendedApi
