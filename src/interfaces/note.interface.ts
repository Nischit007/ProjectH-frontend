import type { IResident } from './resident.interface';
import type { IUser } from './user.interface';

export interface INoteComment {
  id: number;
  user: Partial<IUser>;
  comment: string;
  date: Date;
}

export enum NoteCategory {
  CLINICAL = 'CLINICAL',
  MEDICAL = 'MEDICAL',
  PSYCHOLOGICAL = 'PSYCHOLOGICAL',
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
  comments: INoteComment[];

  flagged?: {
    user: Partial<IUser>;
    date: Date;
    description: string;
  };
}
