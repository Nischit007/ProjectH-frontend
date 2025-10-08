import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AsyncState, type AsyncResource, type ITask } from '@/interfaces';

const initialState = {} as AsyncResource<ITask>;

const taskSlice = createSlice({
  name: 'task',
  initialState: initialState,
  reducers: {
    setList: (state, action: PayloadAction<ITask[]>) => {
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
    setDetails: (state, action: PayloadAction<ITask>) => {
      state.details = action.payload;
      return state;
    },
  },
});

export const TaskActions = taskSlice.actions;

export default taskSlice.reducer;
