import type { IResident } from '../resident.interface';
import type { FormType } from '../types';
import type { IUser } from '../user.interface';

export enum FormStatus {
  COMPLETED = 'COMPLETE',
  INPROGRESS = 'INPROGRESS',
  UNTOUCHED = 'UNTOUCHED',
}
export interface Form<T> {
  id: string;
  form_type: FormType;
  status: FormStatus;
  user: Partial<IUser>;
  form_id?: number;
  conducted_on: Date;
  last_update: Date;
  resident: IResident;
  date: Date;
  data: T;
  is_archive: boolean;
}

export * from './aboutMeAssessmentForm.interface';
export * from './behaviourSupportPlanForm.interface';
export * from './mobilityTransferAssessmentForm.interface';
export * from './selfAdministrationMedication.interface';
export * from './barthelIndex.interface';
export * from './bradenScale.interface';
export * from './fallRisk.interface';
export * from './oralHealthAssessment.interface';
export * from './miniNutritionAssessment.interface';
export * from './deMortonMobility.interface';
export * from './deliriumScreening.interface';
export * from './admissionIntake.interface';
export * from './modifiedResident.interface';
