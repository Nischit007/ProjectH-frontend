import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AsyncState, type AsyncResource, type IDocument } from '@/interfaces';

const initialState = {} as AsyncResource<IDocument>;

const documentSlice = createSlice({
  name: 'document',
  initialState: initialState,
  reducers: {
    setList: (state, action: PayloadAction<IDocument[]>) => {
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
    setDetails: (state, action: PayloadAction<IDocument>) => {
      state.details = action.payload;
      return state;
    },
  },
});

export const DocumentActions = documentSlice.actions;

export default documentSlice.reducer;
