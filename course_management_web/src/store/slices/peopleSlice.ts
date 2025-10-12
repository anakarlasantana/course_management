import { createSlice } from '@reduxjs/toolkit';

interface Person {
    id: string;
    nome: string;
    cpf: string;
    email: string;
}

interface PeopleState {
    list: Person[];
}

const initialState: PeopleState = {
    list: [], 
};

const peopleSlice = createSlice({
    name: 'people',
    initialState,
    reducers: {
        setPeople: (state, action) => {
             state.list = action.payload;
        }
    },
});

export const { setPeople } = peopleSlice.actions;
export default peopleSlice.reducer;