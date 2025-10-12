import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

interface NavigationState {
    activeTabId: string;
}

const initialState: NavigationState = {
    activeTabId: 'Cursos',
};

const navigationSlice = createSlice({
    name: 'navigation',
    initialState,
    reducers: {
        setActiveTab: (state, action: PayloadAction<string>) => {
            state.activeTabId = action.payload;
        },
    },
});

export const { setActiveTab } = navigationSlice.actions;
export default navigationSlice.reducer;

export const selectActiveTabId = (state: RootState) => state.navigation.activeTabId;
