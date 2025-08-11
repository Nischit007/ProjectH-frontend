import * as yup from 'yup';
import { BodyDiagram, WoundType, type IWound } from '@/interfaces';

export const WoundFormik = {
  initialValues: (value?: IWound) => ({
    id: value?.id,
    date: value?.date || new Date(),
    wound_type: value?.wound_type || WoundType.SKIN_TEAR,
    wound_classifiction: value?.wound_classification,
    location: {
      diagram: value?.location?.diagram || BodyDiagram.FRONT,
      x: value?.location?.x,
      y: value?.location?.y,
      label: value?.location?.label,
    },
    additional_information: value?.additional_information,
  }),
  validationSchema: yup.object().shape({
    date: yup.string().required(' '),
    wound_type: yup.string().required(' '),
    wound_classifiction: yup.string().required(' '),
    location: yup.object().shape({
      diagram: yup.string().required(' '),
      label: yup.string().required(' '),
    }),
  }),
};

export const WoundClassification: Record<
  WoundType,
  { label: string; description?: string; image?: string }[]
> = {
  [WoundType.SKIN_TEAR]: [
    {
      label: 'Category 1a',
      description:
        'A skin tear where the edges can be realigned to the normal anatomical position (without undue stretching) and the skin or flap colour is not pale, dusky or darkened',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
    {
      label: 'Category 1b',
      description:
        'A skin tear where the edges can be realigned to the normal anatomical position (without undue stretching) and the skin or flap colour is pale, dusky or darkened',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
    {
      label: 'Category 2a',
      description:
        'A skin tear where the edges cannot be realigned to the normal anatomical position and the skin or flap colour is not pale, dusky or darkened',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
    {
      label: 'Category 2b',
      description:
        'A skin tear where the edges cannot be realigned to the normal anatomical position and the skin or flap colour is pale, dusky or darkened',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
    {
      label: 'Category 3 ',
      description: 'A skin tear where the skin flap is completely absent',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
  ],
  [WoundType.IAD]: [
    {
      label: 'No redness and skin intact (at risk)',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
    {
      label: 'Category 1 - Red* but skin intact (mild)',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
    {
      label: 'Category 2 - Red* with skin breakdown (moderate-severe)',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
  ],
  [WoundType.PRESSURE_INJURY]: [
    {
      label: 'Stage 1',
      description: 'Non-blanchable erythema',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
    {
      label: 'Stage 2',
      description: 'Partial thickness skin loss',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
    {
      label: 'Stage 3',
      description: 'Full thickness skin loss',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
    {
      label: 'Stage 4',
      description: 'Full thickness tissue loss',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
    {
      label: 'Unstageable ',
      description: '',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
    {
      label: 'Suspecgted deep tissue injury ',
      description: '',
      image: '/images/wound/skin_tear-category_2a.jpg',
    },
  ],
  [WoundType.OTHER]: [],
};
