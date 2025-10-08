import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  AsyncState,
  Chart,
  type ChartGeneric,
  type IWound,
  type IWoundRecord,
} from '@/interfaces';
import type { State } from './interface';

const initialState = {
  list: {},
  listState: AsyncState.IDLE,
  details: {},
  detailsState: AsyncState.IDLE,
} as State;

const chartSlice = createSlice({
  name: 'chart',
  initialState: initialState,
  reducers: {
    setListState: (state, action: PayloadAction<AsyncState>) => {
      state.listState = action.payload;
      return state;
    },
    setList: (
      state,
      action: PayloadAction<{
        type: Chart | 'wound_records';
        data: ChartGeneric<any>[] | IWound[] | IWoundRecord[];
      }>
    ) => {
      state.list = {
        ...state.list,
        [action.payload.type]: action?.payload?.data,
      };
      return state;
    },
    setDetailsState: (state, action: PayloadAction<AsyncState>) => {
      state.detailsState = action.payload;
      return state;
    },
    setDetails: (state, action: PayloadAction<any>) => {
      state.details = action?.payload;
      return state;
    },
  },
});

export const ChartActions = chartSlice.actions;

export default chartSlice.reducer;
