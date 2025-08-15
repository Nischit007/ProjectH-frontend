import type { FormType } from './types';
import type { IUser } from './user.interface';

export interface Form {
  type: FormType;
  number: string;
  conducted_by: Partial<IUser>;
  conducted_on: Date;
  last_update: Date;
}
