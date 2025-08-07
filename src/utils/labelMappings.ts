import { NoteCategory } from '@/interfaces';
import { IncidentType } from '@/interfaces/incident.interface';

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

}