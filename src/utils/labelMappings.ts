import { NoteCategory, IncidentType, DocumentCategory } from '@/interfaces';

export const NoteCategoryLabels: Record<NoteCategory, string> = {
  [NoteCategory.CLINICAL]: 'Clinical',
  [NoteCategory.MEDICAL]: 'Medical',
  [NoteCategory.PSYCHOLOGICAL]: 'Psychological',
};

export const IncidentTypeLabels: Record<IncidentType, string> = {
  [IncidentType.SKIN_TEAR]: 'Skin tear',
  [IncidentType.MEDICATION_ERROR]: 'Medical error',
  [IncidentType.WOUND]: 'Wound',
  [IncidentType.FALL]: 'Fall',
};

export const DocumentCategoryLabels: Record<DocumentCategory, string> = {
  [DocumentCategory.MEDICAL_DOCUMENT]: 'Medical Document',
  [DocumentCategory.CLINICAL_DOCUMENT]: 'Clinical Document',
};
