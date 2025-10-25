import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  AsyncState,
  type AboutMeAssessmentForm,
  type AdmissionIntakeForm,
  type AsyncResource,
  type BarthelIndex,
  type BehaviourSupportPlanForm,
  type BradenScale,
  type DeliriumScreening,
  type DeMortonMobility,
  type FallRisk,
  type Form,
  type MiniNutritionalAssessment,
  type MobilityTransferAssessmentForm,
  type ModifiedResidentForm,
  type OralHealthAssessment,
  type SelfAdministrationForm,
} from '@/interfaces';

const initialState = {} as AsyncResource<
  Form<
    | AboutMeAssessmentForm
    | AdmissionIntakeForm
    | BehaviourSupportPlanForm
    | BarthelIndex
    | BradenScale
    | DeliriumScreening
    | DeMortonMobility
    | FallRisk
    | MiniNutritionalAssessment
    | MobilityTransferAssessmentForm
    | ModifiedResidentForm
    | OralHealthAssessment
    | SelfAdministrationForm
  >
>;

const formSlice = createSlice({
  name: 'form',
  initialState: initialState,
  reducers: {
    setLastLoadedId: (state, action: PayloadAction<string>) => {
      state.lastLoadedId = action.payload;
      return state;
    },
    setListState: (state, action: PayloadAction<AsyncState>) => {
      state.listState = action.payload;
      return state;
    },
    setList: (state, action: PayloadAction<Form<any>[]>) => {
      state.list = action?.payload;
      return state;
    },
    setDetailsState: (state, action: PayloadAction<AsyncState>) => {
      state.detailsState = action.payload;
      return state;
    },
    setDetails: (state, action: PayloadAction<Form<any>>) => {
      state.details = action.payload;
      return state;
    },
  },
});

export const FormActions = formSlice.actions;

export default formSlice.reducer;
