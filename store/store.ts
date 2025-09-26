import { combineReducers, configureStore } from '@reduxjs/toolkit';
import selectedReducer from './selectedSlice';
import searchReducer from './searchSlice';
import { api } from '@/service/moviesApi';

const rootReducer = combineReducers({
    selectedReducer: selectedReducer,
    [api.reducerPath]: api.reducer,
    search: searchReducer,
});

export const setupStore = (preloadedState?: Partial<RootState>) => {
    return configureStore({
        reducer: rootReducer,
        preloadedState,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().concat(api.middleware),
    });
};

export type AppStore = ReturnType<typeof setupStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore['dispatch'];
