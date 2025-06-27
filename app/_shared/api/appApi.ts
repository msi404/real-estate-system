import { api } from '@/shared/lib/features/api-slice'

const injectedRtkApi = api.injectEndpoints({
	endpoints: (build) => ({
		postApiAuthLogin: build.mutation({
			query: (queryArg) => ({
				url: `/auth`,
				method: 'POST',
				body: queryArg
			})
		})
	}),
	overrideExisting: false
})

export { injectedRtkApi as api }

export const { usePostApiAuthLoginMutation } = injectedRtkApi
