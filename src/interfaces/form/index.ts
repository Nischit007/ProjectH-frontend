import type { FormType } from '../types';
import type { IUser } from '../user.interface';

export enum FormStatus {
  COMPLETED = 'completed',
  INPROGRESS = 'inprogress',
}
export interface Form {
  id: string;
  type: FormType;
  number: string;
  status: FormStatus;
  conducted_by: Partial<IUser>;
  conducted_on: Date;
  last_update: Date;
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