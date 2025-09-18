import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  type Floor,
  type Home,
  type IResident,
  type IUser,
} from '@/interfaces';
import type { OptionState } from './interface';

const initialState = {
  home: {
    list: [],
    record: {},
  },
  resident: {
    list: [],
    record: {},
  },
  user: {
    list: [],
    record: {},
  },
  floor: {
    list: [],
    record: {},
  },
} as OptionState;

const optionSlice = createSlice({
  name: 'tenant',
  initialState: initialState,
  reducers: {
    setHome: (state, action: PayloadAction<Home[]>) => {
      state.home.list = action.payload || [];
      state.home.record =
        action?.payload?.reduce((prevValue: Record<string, any>, current) => {
          prevValue[current.id] = current;
          return prevValue;
        }, {}) || {};
      return state;
    },
    setUser: (state, action: PayloadAction<IUser[]>) => {
      state.user.list = action.payload;
      state.user.record = action?.payload?.reduce(
        (prevValue: Record<string, any>, current) => {
          prevValue[current.id] = current;
          return prevValue;
        },
        {}
      );
      return state;
    },
    setResident: (state, action: PayloadAction<IResident[]>) => {
      state.resident.list = action.payload;
      state.resident.record = action?.payload?.reduce(
        (prevValue: Record<string, any>, current) => {
          prevValue[current.id] = current;
          return prevValue;
        },
        {}
      );
      return state;
    },
    setFloor: (state, action: PayloadAction<Floor[]>) => {
      state.floor.list = action.payload;
      state.floor.record = action?.payload?.reduce(
        (prevValue: Record<string, any>, current) => {
          prevValue[current.id] = current;
          return prevValue;
        },
        {}
      );
      return state;
    },
  },
});

export const OptionActions = optionSlice.actions;

export default optionSlice.reducer;
