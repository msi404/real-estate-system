import { combineSlices, configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { persistReducer, persistStore } from 'redux-persist'
import storage from 'redux-persist/lib/storage'

import { api } from '@/shared/lib/features/api-slice'
import { authSlice } from '@/shared/lib/features/auth-slice'

const persistConfig = {
	key: 'root',
	storage
}

const rootReducer = combineSlices(api, authSlice)

const persistedReducer = persistReducer(persistConfig, rootReducer)

export type RootState = ReturnType<typeof persistedReducer>

export const makeStore = () => {
	const store = configureStore({
		reducer: persistedReducer,
		middleware: (getDefaultMiddleware) =>
			getDefaultMiddleware({ serializableCheck: false }).concat(api.middleware)
	})
	const persistor = persistStore(store)
	setupListeners(store.dispatch)
	return { store, persistor }
}

export type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore['store']['dispatch']
export const store = makeStore()
