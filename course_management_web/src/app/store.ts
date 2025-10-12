import { configureStore } from '@reduxjs/toolkit';
import navigationSlice from '../store/slices/NavigationSlice';
import peopleSlice from '../store/slices/peopleSlice';

export const store = configureStore({
    reducer: {
        navigation: navigationSlice,
        people: peopleSlice,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;