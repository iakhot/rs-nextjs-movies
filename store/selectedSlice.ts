import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/store/store';

export interface SelectedState {
    selectedMovies: number[];
}

const initialState: SelectedState = {
    selectedMovies: [],
};

export const selectedSlice = createSlice({
    name: 'selectedReducer',
    initialState,
    reducers: {
        selectMovie: (state, action: PayloadAction<number>) => {
            state.selectedMovies.push(action.payload);
        },
        unselectMovie: (state, action: PayloadAction<number>) => {
            state.selectedMovies = state.selectedMovies.filter(
                (m) => m !== action.payload
            );
        },
        unselectAll: (state) => {
            state.selectedMovies = [];
        },
    },
});

export const { selectMovie, unselectMovie, unselectAll } =
    selectedSlice.actions;

export default selectedSlice.reducer;

export const selectedReducer = (state: RootState) =>
    state.selectedReducer.selectedMovies;
