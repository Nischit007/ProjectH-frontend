import type {
  AsyncState,
  CarePlan,
  FormType,
  ICareplanEvalutation,
  IResident,
} from '@/interfaces';

export interface ResidentStateInterface {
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
  // careplan-evaluate
  carePlanEvaluation: {
    listState: AsyncState;
    list: ICareplanEvalutation[];
    details: ICareplanEvalutation;
    detailsState: AsyncState;
  };
}
