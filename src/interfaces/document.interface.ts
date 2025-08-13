import type { IResident } from './resident.interface';
import type { IUser } from './user.interface';

export enum DocumentCategory {
  MEDICAL = 'medical',
  CLINICAL = 'clinical',
}

export interface IDocument {
  id: number;
  title: string;
  file_name: string;
  category: DocumentCategory;
  uploaded_on: Date;
  resident: IResident;
  user: Partial<IUser>;
}
