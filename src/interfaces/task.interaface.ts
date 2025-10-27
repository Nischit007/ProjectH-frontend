import type { IResident } from './resident.interface';
import type { Day } from './types';

export enum TaskOccurance {
  ONCE = 'ONCE',
  EVERYDAY = 'EVERYDAY',
  WEEK = 'WEEK',
  FORTNIGHT = 'FORTNIGHT',
  MONTH = 'MONTH',
  QUARTER = 'QUARTER',
  YEAR = 'YEAR',
  DAY = 'DAY',
  MULTIPLE = 'MULTIPLE',
}

export enum TaskActiveFrequency {
  ONCE = 'ONCE',
  MORE_THAN_ONCE = 'MORE_THAN_ONCE',
}

export enum TaskStatus {
  INPROGRESS = 'INPROGRESS',
  UPCOMING = 'UPCOMING',
  OVERDUE = 'OVERDUE',
}

export enum TaskPriority {
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
}

export enum TaskAssignedTo {
  CLINICAL_MANAGER = 'CLINICAL_MANAGER',
  DOCTOR = 'DOCTOR',
  REGISTERED_NURSE = 'REGISTERED_NURSE',
  CARE_STAFF = 'CARE_STAFF',
}

export interface ITask {
  id: string;
  resident: IResident;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  is_favourite: boolean;
  is_completed: boolean;
  days: Day[];
  assigned_to: TaskAssignedTo;
  task_occurance: TaskOccurance;
  active_frequency: TaskActiveFrequency;
  start_date: Date;
  end_date: Date;
  start_time: string;
  end_time: string;
  created_at: Date;
  repeat_hour: number;
  repeat_min: number;
  time: string;
  is_archive: boolean;
}
