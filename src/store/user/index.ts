import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AsyncListState, type AsyncList, type IUser } from '@/interfaces';

const initialState = {} as AsyncList<IUser>;

export const userSlice = createSlice({
  name: 'user',
  initialState: initialState,
  reducers: {
    setList: (state, action: PayloadAction<IUser[]>) => {
      state.data = action.payload;
      return state;
    },
    setState: (state, action: PayloadAction<AsyncListState>) => {
      state.state = action.payload;
      return state;
    },
  },
});

export const UserStoreActons = userSlice.actions;

export default userSlice.reducer;
