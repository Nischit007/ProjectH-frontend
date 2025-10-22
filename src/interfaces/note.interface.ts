import type { IResident } from './resident.interface';
import type { IUser } from './user.interface';

export interface INoteComment {
  id: string;
  user: Partial<IUser>;
  comment: string;
  created_at: Date;
}

export enum NoteCategory {
  CLINICAL = 'CLINICAL',
  MEDICAL = 'MEDICAL',
  PSYCHOLOGICAL = 'PSYCHOLOGICAL',
}

export interface INote {
  id: string;

  title?: string;
  note: string;
  category: NoteCategory;

  is_favouriate?: boolean;

  resident: Partial<IResident>;
  date?: Date;
  user: Partial<IUser>;
  note_comments: INoteComment[];

  is_archive: boolean;
  flagged?: {
    user: Partial<IUser>;
    date: Date;
    description: string;
  };
}
