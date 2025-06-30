import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { api } from '@/shared/api/appApi'
import type { RootState } from '@/shared/lib'

export type AuthState = {
	authToken: string | null
	fullname: string | null
	userName: string | null
	claims: string[]
	refreshToken: string | null
	role: number | null
}

const defaultState: AuthState = {
	authToken: null,
	fullname: null,
	userName: null,
	claims: [],
	refreshToken: null,
	role: null
}

const loadInitialState = (): AuthState => {
	if (typeof window !== 'undefined') {
		const stored = localStorage.getItem('user')
		if (stored) {
			try {
				return JSON.parse(stored)
			} catch (e) {
				console.error('Failed to parse localStorage user', e)
				localStorage.removeItem('user')
			}
		}
	}
	return defaultState
}

const initialState: AuthState = loadInitialState()

export const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		setUser: (state, action: PayloadAction<Partial<AuthState>>) => {
			const user = { ...state, ...action.payload }
			if (typeof window !== 'undefined') {
				localStorage.setItem('user', JSON.stringify(user))
			}
			return user
		},
		logout: () => {
			if (typeof window !== 'undefined') {
				localStorage.removeItem('user')
			}
			return defaultState
		}
	},
	extraReducers: (builder) => {
		builder.addMatcher(
			api.endpoints.postApiAuth.matchFulfilled,
			(_state, { payload }) => {
				// eslint-disable-next-line @typescript-eslint/ban-ts-comment
				//@ts-expect-error
				const userData: AuthState = payload.data
				if (typeof window !== 'undefined') {
					localStorage.setItem('user', JSON.stringify(userData))
				}
				return userData
			}
		)
	}
})

export const { setUser, logout } = authSlice.actions
export const selectToken = (state: RootState) => state.auth.authToken
export const selectUser = (state: RootState) => state.auth
export default authSlice.reducer
