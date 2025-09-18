import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AsyncState, type AsyncResource, type INote } from '@/interfaces';

const initialState = {} as AsyncResource<INote>;

const noteSlice = createSlice({
  name: 'note',
  initialState: initialState,
  reducers: {
    setList: (state, action: PayloadAction<INote[]>) => {
      state.list = action.payload;
      return state;
    },
    setListState: (state, action: PayloadAction<AsyncState>) => {
      state.listState = action.payload;
      return state;
    },
    setDetailsState: (state, action: PayloadAction<AsyncState>) => {
      state.detailsState = action.payload;
      return state;
    },
    setDetails: (state, action: PayloadAction<INote>) => {
      state.details = action.payload;
      return state;
    },
  },
});

export const NoteActions = noteSlice.actions;

export default noteSlice.reducer;
