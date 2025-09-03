import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AsyncState, type AsyncResource, type IResident } from '@/interfaces';

const initialState = {} as AsyncResource<IResident>;

const residentSlice = createSlice({
  name: 'resident',
  initialState: initialState,
  reducers: {
    setListState: (state, action: PayloadAction<AsyncState>) => {
      state.listState = action.payload;
      return state;
    },
    setList: (state, action: PayloadAction<IResident[]>) => {
      state.list = action.payload;
      return state;
    },
    setDetailsState: (state, action: PayloadAction<AsyncState>) => {
      state.detailsState = action.payload;
      return state;
    },
    setDetails: (state, action: PayloadAction<IResident>) => {
      state.details = action.payload;
      return state;
    },
  },
});

export const ResidentActions = residentSlice.actions;

export default residentSlice.reducer;
