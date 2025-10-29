import type {
  Alert,
  AsyncState,
  CarePlan,
  FormType,
  Handover,
  ICareplanEvalutation,
  IResident,
  ResidentPreference,
  ResidentRecentScreen,
} from '@/interfaces';

export interface ResidentStateInterface {
  lastLoadedId?: string;
  // residents
  resident: {
    listState: AsyncState;
    list: IResident[];
    details: IResident;
    detailsState: AsyncState;
  };
  //  careplan``
  carePlan: {
    state: AsyncState;
    details: Record<FormType, CarePlan<any>>;
  };
  // preference
  preference: {
    state: AsyncState;
    details: ResidentPreference;
  };
  recentScreen: {
    state: AsyncState;
    list: ResidentRecentScreen[];
  };
  // careplan-evaluate
  carePlanEvaluation: {
    listState: AsyncState;
    list: ICareplanEvalutation[];
    details: ICareplanEvalutation;
    detailsState: AsyncState;
  };
  // alert
  alert: {
    listState: AsyncState;
    list: Alert[];
  };
  // handover
  handover: {
    current: Partial<Handover>;
    currentState: AsyncState;
    list: Handover[];
    listState: AsyncState;
  };
}
