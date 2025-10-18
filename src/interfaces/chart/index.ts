import type { IResident } from '../resident.interface';
import type { Chart } from '../types';
import type { IUser } from '../user.interface';

export interface ChartGeneric<T> {
  id: string;
  data: T;
  resident: Partial<IResident>;
  date: Date;
  user: IUser;
  chart_type: Chart;
  is_archive: boolean;
}
export * from './bowelChart.interface';
export * from './vitalSignChart.interface';
export * from './woundChart.interface';
export * from './neurologicalChart.interface';
export * from './abbeyPainChart.interface';
export * from './fluidIntakeChart.interface';
export * from './fluidBalance.interface';
export * from './foodFluidChart.interface';
