import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AsyncState, type AsyncResource, type ITenant } from '@/interfaces';

const initialState = {} as AsyncResource<ITenant>;

const tenantSlice = createSlice({
  name: 'tenant',
  initialState: initialState,
  reducers: {
    setList: (state, action: PayloadAction<ITenant[]>) => {
      state.list = action.payload;
      return state;
    },
    setListState: (state, action: PayloadAction<AsyncState>) => {
      state.listState = action.payload;
      return state;
    },
    setDetails: (state, action: PayloadAction<ITenant>) => {
      state.details = action.payload;
      return state;
    },
    setDetailsState: (state, action: PayloadAction<AsyncState>) => {
      state.detailsState = action.payload;
      return state;
    },
  },
});

export const TenantActions = tenantSlice.actions;

export default tenantSlice.reducer;
