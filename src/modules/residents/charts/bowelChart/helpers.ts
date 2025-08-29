import * as yup from 'yup';
import {
  BowelContinenceStatus,
  BowelOdour,
  BowelQuantity,
  BowelUrgency,
  BowelColor,
  BowelType,
  type IBowel,
} from '@/interfaces';

export const BowelRecordFormik = {
  initialValues: (value?: IBowel) => ({
    id: value?.id,
    date: value?.date || new Date(),
    bowel_opened_today: value?.bowel_opened_today || false,
    continence_status:
      value?.continence_status || BowelContinenceStatus.CONTINENT,
    type: value?.type || BowelType.CONSTIPATION,
    classification: value?.classification,
    quantity: value?.quantity || BowelQuantity.LESS_THAN_QUARTER_CUP,
    color: value?.color || BowelColor.BROWN,
    odour: value?.odour || BowelOdour.NORMAL,
    urgency: value?.urgency || BowelUrgency.NONE,
  }),

  validationSchema: yup.object().shape({
    date: yup.string().required(' '),
  }),
};

export const BowelTypeOptions: Record<
  BowelType,
  { label: string; description?: string; image?: string }[]
> = {
  [BowelType.CONSTIPATION]: [
    {
      label: 'Type 1',
      description: 'Separate hard lumps, like nuts (hard to pass)',
      image: '/images/wound/skin_tear-category_1a.png',
    },
    {
      label: 'Type 2',
      description: 'Sausage-shaped but lumpy',
      image: '/images/wound/skin_tear-category_1b.png',
    },
  ],
  [BowelType.NORMAL]: [
    {
      label: 'Type 3',
      description: 'Like a sausage but with cracks on the surface',
      image: '/images/wound/iad_category1.png',
    },
    {
      label: 'Type 4',
      description: 'Like a sausage or snake, smooth and soft (Ideal/Normal)',
      image: '/images/wound/iad_category2.png',
    },
  ],
  [BowelType.DIARRHEA]: [
    {
      label: 'Type 5',
      description: 'Soft blobs with clear-cut edges (passed easily',
      image: '/images/wound/pressure_injury-stage_1.png',
    },
    {
      label: 'Type 6',
      description: 'Fluffy pieces with ragged edges, a mushy stool',
      image: '/images/wound/pressure_injury-stage_2.png',
    },

    {
      label: 'Type 7',
      description: 'Watery, no solid pieces (entirely liquid)',
      image: '/images/wound/pressure_injury-unstageable.png',
    },
  ],
};
