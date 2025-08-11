import { DocumentCategory, type IDocument } from '@/interfaces/document.interface';
import { residents } from './residentData';



export const documents: IDocument[] = [
  {
    title:'Resident Medical Record',
    category: DocumentCategory.MEDICAL_DOCUMENT,
    file_name:'scan.pdf',
    resident: residents[0],
    uploaded_on: new Date('2025-08-06T18:00:00'),
    user: {
        full_name: 'Leonardo Decaprio',
        designation: 'Registered Nurse',
        
      },
  },

  {
    title:'Resident Clinical Record',
    category: DocumentCategory.CLINICAL_DOCUMENT,
    file_name:'scan.doc',
    resident: residents[1],
    uploaded_on: new Date('2025-08-06T18:00:00'),
    user: {
        full_name: 'Will Smith',
        designation: 'Registered Nurse',    
      },
  },
]