import { configureStore } from '@reduxjs/toolkit';
import navigationReducer from '../store/slices/navigationSlice';
import peopleReducer from '../store/slices/peopleSlice';

export const store = configureStore({
    reducer: {
        // O estado 'navigation' será gerenciado pelo navigationReducer
        navigation: navigationReducer,
        // O estado 'people' será gerenciado pelo peopleReducer
        people: peopleReducer,
    },
    // O Redux Toolkit configura DevTools e Thunk automaticamente
});

// Tipos para facilitar a tipagem dos hooks e funções
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;