import type { Form, FormStatus } from './form';
import type { Floor } from './home.interface';
import type { Chart, FormType } from './types';
import type { IUser } from './user.interface';

export enum ResidentGroupEnum {
  PERMANENT = 'PERMANENT',
  RESPITE = 'RESPITE',
  PALLIATIVE = 'PALLIATIVE',
  TRANSITIONAL = 'TRANSITIONAL',
  DEMENTIA_SPECIFIC = 'DEMENTIA_SPECIFIC',
}

export enum ResidentStatusEnum {
  ACTIVE = 'ACTIVE',
  HOSPITAL = 'HOSPITAL',
  SOCIAL_LEAVE = 'SOCIAL_LEAVE',
  DISCHARGED = 'DISCHARGED',
  DECEASED = 'DECEASED',
}

export enum ResidentGender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  NON_BINARY = 'NON_BINARY',
  TRANSGENDER_MALE = 'TRANSGENDER_MALE',
  TRANSGENDER_FEMALE = 'TRANSGENDER_FEMALE',
  GENDERQUEER = 'GENDERQUEER',
  AGENDER = 'AGENDER',
  INTERSEX = 'INTERSEX',
  TWO_SPIRIT = 'TWO_SPIRIT',
  PREFER_NOT_TO_SAY = 'PREFER_NOT_TO_SAY',
}

export interface ResidentPreference {
  id: string;
  charts: Chart[];
}

export interface ResidentRecentScreen {
  id: number;
  status: FormStatus;
  user: IUser;
  resident: IResident;
  form_type: FormType;
  form_id: string;
  reported_at: Date;
}
export interface IResident {
  id: string;
  title?: string; // MR.,  MRs.,  Dr, Other

  full_name?: string;
  first_name?: string;
  last_name?: string;
  middle_name?: string;

  email: string;
  contact: string;
  address: string;
  photo: string;
  floor?: Floor;
  room: string;
  gender?: ResidentGender;
  languages?: string[];
  marital_status?: string;
  birth_date?: Date;
  admission_date: Date;
  updated_at?: Date;
  groups?: ResidentGroupEnum[];
  status?: ResidentStatusEnum;
  is_archive: boolean;
}

export interface CarePlan<T> {
  forms: Form<T>;
  comments: {
    id: string;
    comment: string;
    user: IUser;
    type: string;
    created_at: Date;
  }[];
}

export interface ICareplanEvalutation {
  id: string;
  date: Date;
  next_evaluation_due: Date;
  note: string;
  user: Partial<IUser>;
}

export interface Handover {
  id: string;
  notes: string;
  user: Partial<IUser>;
  resident: Partial<IResident>;
  created_at: Date;
  updated_at: Date;
}

export interface Alert {
  id: string;
  resident: Partial<IResident>;
  date: Date;
  title: string;
  description: string;
  type: string; // enum(INCIDENT, WOUND, FORM)
  created_by: Partial<IUser>;
  is_resolved: boolean;
  end_date: Date;
  ref_id: string;
}
