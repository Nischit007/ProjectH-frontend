import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AsyncState, type AsyncResource, type Incident } from '@/interfaces';

const initialState = {} as AsyncResource<Incident>;

const incidentSlice = createSlice({
  name: 'incident',
  initialState: initialState,
  reducers: {
    setList: (state, action: PayloadAction<Incident[]>) => {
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
    setDetails: (state, action: PayloadAction<Incident>) => {
      state.details = action.payload;
      return state;
    },
  },
});

export const IncidentActions = incidentSlice.actions;

export default incidentSlice.reducer;
