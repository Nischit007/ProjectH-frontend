import type { IResident } from './resident.interface';
import type { IUser } from './user.interface';

export interface IComment {
  id: number;
  user: Partial<IUser>;
  comment: string;
  date: Date;
}

export enum NoteCategory {
  CLINICAL_NOTE = 'CLINICAL_NOTE',
  MEDICAL_NOTE = 'MEDICAL_NOTE',
  PSYCHOLOGICAL_NOTE = 'PSYCHOLOGICAL_NOTE',
}

export interface INote {
  id: number;

  title: string;
  description: string;
  category: NoteCategory;

  is_favouriate?: boolean;

  resident: Partial<IResident>;
  date?: Date;
  user: Partial<IUser>;
  comments?: IComment[];
}
