import { NoteCategory, IncidentType, WoundType } from '@/interfaces';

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

export const WoundTypeLabels: Record<WoundType, string> = {
  [WoundType.IAD]: 'IAD',
  [WoundType.OTHER]: 'Other',
  [WoundType.PRESSURE_INJURY]: 'Pressure Injury',
  [WoundType.SKIN_TEAR]: 'Skin Tear',
};
