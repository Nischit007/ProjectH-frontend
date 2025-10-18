import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AsyncState, type AsyncResource, type Audit } from '@/interfaces';

const initialState = {} as AsyncResource<Audit>;

const auditSlice = createSlice({
  name: 'audit',
  initialState: initialState,
  reducers: {
    setList: (state, action: PayloadAction<Audit[]>) => {
      state.list = action.payload;
      return state;
    },
    setListState: (state, action: PayloadAction<AsyncState>) => {
      state.listState = action.payload;
      return state;
    },
  },
});

export const AuditActions = auditSlice.actions;

export default auditSlice.reducer;
