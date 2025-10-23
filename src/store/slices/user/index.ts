import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AsyncState, type AsyncResource, type IUser } from '@/interfaces';

const initialState = {} as AsyncResource<IUser>;

const userSlice = createSlice({
  name: 'user',
  initialState: initialState,
  reducers: {
    setList: (state, action: PayloadAction<IUser[]>) => {
      state.list = action.payload;
      return state;
    },
    setListState: (state, action: PayloadAction<AsyncState>) => {
      state.listState = action.payload;
      return state;
    },
    setDetails: (state, action: PayloadAction<IUser>) => {
      state.details = action.payload;
      return state;
    },
    setDetailsState: (state, action: PayloadAction<AsyncState>) => {
      state.detailsState = action.payload;
      return state;
    },
  },
});

export const UserActions = userSlice.actions;

export default userSlice.reducer;
