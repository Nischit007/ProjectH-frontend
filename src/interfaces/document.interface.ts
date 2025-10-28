import type { IResident } from './resident.interface';
import type { IUser } from './user.interface';

export enum DocumentCategory {
  MEDICAL = 'MEDICAL',
  CLINICAL = 'CLINICAL',
}

export interface IDocument {
  id: string;
  file_name: string;
  title: string;
  category: DocumentCategory;
  uploaded_on: Date;
  resident: IResident;
  user: Partial<IUser>;
  is_archive: boolean;
}
