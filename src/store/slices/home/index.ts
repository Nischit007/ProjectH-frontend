import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AsyncState, type AsyncResource, type Home } from '@/interfaces';

const initialState = {} as AsyncResource<Home>;

const homeSlice = createSlice({
  name: 'home',
  initialState: initialState,
  reducers: {
    setList: (state, action: PayloadAction<Home[]>) => {
      state.list = action.payload;
      return state;
    },
    setListState: (state, action: PayloadAction<AsyncState>) => {
      state.listState = action.payload;
      return state;
    },
    setDetails: (state, action: PayloadAction<Home>) => {
      state.details = action.payload;
      return state;
    },
    setDetailsState: (state, action: PayloadAction<AsyncState>) => {
      state.detailsState = action.payload;
      return state;
    },
  },
});

export const HomeActions = homeSlice.actions;

export default homeSlice.reducer;
