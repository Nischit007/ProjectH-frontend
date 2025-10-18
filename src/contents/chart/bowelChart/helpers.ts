import * as yup from 'yup';
import {
  BowelContinenceStatus,
  BowelOdour,
  BowelQuantity,
  BowelUrgency,
  BowelColor,
  BowelType,
  type IBowel,
  type ChartGeneric,
} from '@/interfaces';

export const BowelRecordFormik = {
  initialValues: (value?: Partial<ChartGeneric<IBowel>>) => ({
    ...(value?.id ? { id: value?.id } : {}),
    date: value?.date || new Date(),
    data: {
      bowel_opened_today: value?.data?.bowel_opened_today || false,
      continence_status:
        value?.data?.continence_status || BowelContinenceStatus.CONTINENT,
      type: value?.data?.type || BowelType.CONSTIPATION,
      classification: value?.data?.classification,
      notes: value?.data?.notes,
      quantity: value?.data?.quantity || BowelQuantity.LESS_THAN_QUARTER_CUP,
      color: value?.data?.color || BowelColor.BROWN,
      odour: value?.data?.odour || BowelOdour.NORMAL,
      urgency: value?.data?.urgency || BowelUrgency.NONE,
    },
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
