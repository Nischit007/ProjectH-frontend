import {
  NoteCategory,
  IncidentType,
  WoundType,
  WoundRecordStatus,
  BodyDiagram,
  DocumentCategory,
} from '@/interfaces';

export const NoteCategoryLabels: Record<NoteCategory, string> = {
  [NoteCategory.CLINICAL]: 'Clinical',
  [NoteCategory.MEDICAL]: 'Medical',
  [NoteCategory.PSYCHOLOGICAL]: 'Psychological',
};

export const IncidentTypeLabels: Record<IncidentType, string> = {
  [IncidentType.SKIN_WOUND]: 'Skin/Wound',
  [IncidentType.BEHAVIOURAL_PSYCHOLOGICAL]: 'Behavioural / Psychological',
  [IncidentType.FALL]: 'Fall',
  [IncidentType.ENVIRONMENTAL_FACILITY]: 'Environmental facility',
  [IncidentType.FINANCIAL_ADMINISTRATIVE]: 'Financial / Administrative',
  [IncidentType.MEDICATION]: 'Medication',
};

export const WoundTypeLabels: Record<WoundType, string> = {
  [WoundType.IAD]: 'IAD',
  [WoundType.OTHER]: 'Other',
  [WoundType.PRESSURE_INJURY]: 'Pressure Injury',
  [WoundType.SKIN_TEAR]: 'Skin Tear',
};

export const WoundRecordStatusLabels: Record<WoundRecordStatus, string> = {
  [WoundRecordStatus.FIRST_VISIT]: 'First Visit',
  [WoundRecordStatus.DETERIORATING]: 'Deteriorating',
  [WoundRecordStatus.IMPROVING]: 'Improving',
  [WoundRecordStatus.STATIC]: 'Static',
};

export const BodyDiagramLabels: Record<BodyDiagram, string> = {
  [BodyDiagram.ARM]: 'Arm',
  [BodyDiagram.BACK]: 'Back body',
  [BodyDiagram.FINGER]: 'Finger',
  [BodyDiagram.FRONT]: 'Front body',
  [BodyDiagram.TOE]: 'Toe',
  [BodyDiagram.RIGHT]: 'Right body',
  [BodyDiagram.LEFT]: 'Left body',
};
export const DocumentCategoryLabels: Record<DocumentCategory, string> = {
  [DocumentCategory.MEDICAL]: 'Medical',
  [DocumentCategory.CLINICAL]: 'Clinical',
};
