import {
  BowelContinenceStatus,
  BowelOdour,
  BowelQuantity,
  BowelUrgency,
  BowelColor,
  BowelType,
  type IBowel,
  UserRole,
} from '@/interfaces';

export const bowelRecords: IBowel[] = [
  {
    id: 1,
    date: new Date('2025-08-05'),
    bowel_opened_today: true,
    continence_status: BowelContinenceStatus.CONTINENT,
    type: BowelType.CONSTIPATION,
    classification: 'Type 1',
    quantity: BowelQuantity.LESS_THAN_QUARTER_CUP,
    color: BowelColor.BROWN,
    odour: BowelOdour.NORMAL,
    urgency: BowelUrgency.NONE,
    notes:
      'Child had passed any urine by marking W if they were wet, D if they were dry.',
    user: {
      fullName: 'Chis Hemsworth',
      designations: [UserRole.CARE_STAFF],
    },
  },

  {
    id: 2,
    date: new Date('2024-08-05'),
    bowel_opened_today: true,
    continence_status: BowelContinenceStatus.BOWEL_OPENED_ON_BEDPAN,
    type: BowelType.NORMAL,
    classification: 'Type 3',
    quantity: BowelQuantity.ONE_AND_HALF_CUPS,
    color: BowelColor.BROWN,
    odour: BowelOdour.UNUSUALLY_OFFENSIVE,
    urgency: BowelUrgency.ACCIDENTAL,
    notes:
      'The Bristol stool scale is a diagnostic tool used by doctors to assess various digestive issues based on the type and shape of poop.',
    user: {
      fullName: 'Will Smith',
      designations: [UserRole.DOCTOR],
    },
  },
];
