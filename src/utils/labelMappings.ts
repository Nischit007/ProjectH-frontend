import { NoteCategory } from '@/interfaces';

export const NoteCategoryLabels: Record<NoteCategory, string> = {
  [NoteCategory.CLINICAL]: 'Clinical',
  [NoteCategory.MEDICAL]: 'Medical',
  [NoteCategory.PSYCHOLOGICAL]: 'Psychological',
};
