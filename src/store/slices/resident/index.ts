import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  AsyncState,
  FormType,
  type Alert,
  type CarePlan,
  type Handover,
  type ICareplanEvalutation,
  type IResident,
  type ResidentPreference,
  type ResidentRecentScreen,
} from '@/interfaces';
import type { ResidentStateInterface } from './interface';

const initialState = {
  lastLoadedId: undefined,
  carePlan: {
    details: {} as Record<FormType, CarePlan<any>>,
    state: AsyncState.IDLE,
  },
  carePlanEvaluation: {
    details: {} as ICareplanEvalutation,
    detailsState: AsyncState.IDLE,
    list: [],
    listState: AsyncState.IDLE,
  },
  resident: {
    details: {} as IResident,
    detailsState: AsyncState.IDLE,
    list: [],
    listState: AsyncState.IDLE,
  },
  recentScreen: {
    list: [],
    state: AsyncState.IDLE,
  },
  alert: {
    list: [],
    listState: AsyncState.IDLE,
  },
  preference: {
    details: {} as ResidentPreference,
    state: AsyncState.IDLE,
  },
  handover: {
    current: {},
    currentState: AsyncState.IDLE,
    list: [],
    listState: AsyncState.IDLE,
  },
} as ResidentStateInterface;

const residentSlice = createSlice({
  name: 'resident',
  initialState: initialState,
  reducers: {
    setLastLoadedId: (state, action: PayloadAction<string>) => {
      state.lastLoadedId = action.payload;
      return state;
    },
    // Resident
    setResidentListState: (state, action: PayloadAction<AsyncState>) => {
      state.resident.listState = action.payload;
      return state;
    },
    setResidentList: (state, action: PayloadAction<IResident[]>) => {
      state.resident.list = action.payload;
      return state;
    },
    setResidentDetailsState: (state, action: PayloadAction<AsyncState>) => {
      state.resident.detailsState = action.payload;
      return state;
    },
    setResidentDetails: (state, action: PayloadAction<IResident>) => {
      state.resident.details = action.payload;
      return state;
    },
    // resident preference
    setPreferenceState: (state, action: PayloadAction<AsyncState>) => {
      state.preference.state = action.payload;
      return state;
    },
    setPreferenceDetails: (
      state,
      action: PayloadAction<ResidentPreference>
    ) => {
      state.preference.details = action.payload;
      return state;
    },
    // recent screen
    setRecentScreenState: (state, action: PayloadAction<AsyncState>) => {
      state.recentScreen.state = action.payload;
      return state;
    },
    setRecentScreen: (state, action: PayloadAction<ResidentRecentScreen[]>) => {
      state.recentScreen.list = action.payload;
      return state;
    },
    // careplan evaluation
    setCarePlanEvaluationListState: (
      state,
      action: PayloadAction<AsyncState>
    ) => {
      state.carePlanEvaluation.listState = action.payload;
      return state;
    },
    setCarePlanEvaluationList: (
      state,
      action: PayloadAction<ICareplanEvalutation[]>
    ) => {
      state.carePlanEvaluation.list = action.payload;
      return state;
    },
    setCarePlanEvaluationDetailsState: (
      state,
      action: PayloadAction<AsyncState>
    ) => {
      state.carePlanEvaluation.detailsState = action.payload;
      return state;
    },
    setCarePlanEvaluationDetails: (
      state,
      action: PayloadAction<ICareplanEvalutation>
    ) => {
      state.carePlanEvaluation.details = action.payload;
      return state;
    },
    // careplan
    setCarePlanState: (state, action: PayloadAction<AsyncState>) => {
      state.carePlan.state = action.payload;
      return state;
    },
    setCarePlanDetails: (
      state,
      action: PayloadAction<{
        type: FormType;
        details: any;
      }>
    ) => {
      state.carePlan.details[action.payload.type] = action.payload.details;
      return state;
    },
    // alert
    setAlertState: (state, action: PayloadAction<AsyncState>) => {
      state.alert.listState = action.payload;
      return state;
    },
    setAlertList: (state, action: PayloadAction<Alert[]>) => {
      state.alert.list = action.payload;
      return state;
    },
    // handover
    setCurrentHandoverState: (state, action: PayloadAction<AsyncState>) => {
      state.handover.currentState = action.payload;
      return state;
    },
    setHandoverListState: (state, action: PayloadAction<AsyncState>) => {
      state.handover.listState = action.payload;
      return state;
    },
    setCurrentHandover: (state, action: PayloadAction<Handover>) => {
      state.handover.current = action.payload;
      return state;
    },
    setHandoverList: (state, action: PayloadAction<Handover[]>) => {
      state.handover.list = action.payload;
      return state;
    },
  },
});

export const ResidentActions = residentSlice.actions;

export default residentSlice.reducer;
