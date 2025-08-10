import type { IResident } from './resident.interface';

export enum TaskOccurance {
  ONCE = 'once',
  EVERYDAY = 'everyday',
  WEEK = 'week',
  FORTNIGHT = 'fortnight',
  MONTH = 'month',
  QUARTER = 'quarter',
  YEAR = 'year',
  DAY = 'day',
  MULTIPLE = 'multiple',
}

export enum ActiveFrequency {
  ONCE = 'once',
  MORE_THAN_ONCE = 'moreThanOnce',
}

export enum TaskStatus {
  INPROGRESS = 'inprogress',
  UPCOMING = 'upcoming',
  OVERDEW = 'overdew',
}

export enum TaskPriority {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}
export enum Role {
  NURSE = 'nurse',
  STAFF = 'staff',
  PHYSIO = 'Physio',
}
export interface ITask {
  id: number;
  resident: IResident;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  is_favourite: boolean;
  assigned_to: Role;
  task_occurance: TaskOccurance;
  active_frequency: ActiveFrequency;
  start_date: Date;
  end_date: Date;
  start_time: string;
  end_time: string;
  created_at: Date;
}
