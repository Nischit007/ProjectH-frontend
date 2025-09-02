import {
  DocumentCategory,
  type IDocument,
} from '@/interfaces/document.interface';
import { residents } from './residentData';
import { UserRole } from '@/interfaces';

export const documents: IDocument[] = [
  {
    id: 1,
    title: 'Resident Medical Record',
    category: DocumentCategory.MEDICAL,
    file_name: 'scan.pdf',
    resident: residents[0],
    uploaded_on: new Date('2025-08-06T18:00:00'),
    user: {
      fullName: 'Leonardo Decaprio',
      designations: [UserRole.DOCTOR],
    },
  },
  {
    id: 1,
    title: 'Resident Clinical Record',
    category: DocumentCategory.CLINICAL,
    file_name: 'scan.doc',
    resident: residents[1],
    uploaded_on: new Date('2025-08-06T18:00:00'),
    user: {
      fullName: 'Will Smith',
      designations: [UserRole.REGISTERED_NURSE],
    },
  },
];
