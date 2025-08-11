import type { IResident } from './resident.interface';
import type { IUser } from './user.interface';



export enum DocumentCategory {
    MEDICAL_DOCUMENT = 'medical_document',
    CLINICAL_DOCUMENT = 'clinical_document',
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

