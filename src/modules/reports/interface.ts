import type { Chart } from '@/interfaces';

export enum FilterModule {
  TASK = 'TASK',
  NOTE = 'NOTE',
  FORM = 'FORM',
  CHART = 'CHART',
  INCIDENT = 'INCIDENT',
}

export interface FilterInterface {
  modules: FilterModule[];
  charts: Chart[];
  residents: string[];
  floors: string[];
  date?: [start?: string, end?: string];
}
