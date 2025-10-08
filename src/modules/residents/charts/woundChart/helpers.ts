import * as yup from 'yup';
import {
  BodyDiagram,
  Wound_PainType,
  WoundRecordStatus,
  WoundType,
  type IWound,
  type IWoundRecord,
} from '@/interfaces';

export const PainLevelDecorder = (value: number) => {
  return value <= 2 ? 'No Pain' : value >= 7 ? 'Worst Pain' : 'Moderate Pain';
};
export const WoundFormik = {
  initialValues: (value?: Partial<IWound>) => ({
    id: value?.id,
    date: value?.date || new Date(),
    wound_type: value?.wound_type || WoundType.SKIN_TEAR,
    wound_classification: value?.wound_classification,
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
    wound_classification: yup.string().required(' '),
    location: yup.object().shape({
      diagram: yup.string().required(' '),
      label: yup.string().required(' '),
    }),
  }),
};
export const WoundRecordFormik = {
  initialValues: (value?: Partial<IWoundRecord>) => ({
    id: value?.id,
    date: value?.date || new Date(),
    size: {
      length: value?.size?.length,
      width: value?.size?.width,
      depth: value?.size?.depth,
    },
    pain_level: value?.pain_level || 0,
    pain_type: value?.pain_type || Wound_PainType.NO_PAIN,
    status: value?.status || WoundRecordStatus.STATIC,
    wound_bed_assessment: {
      tissue_type: {
        necrotic: value?.wound_bed_assessment?.tissue_type?.necrotic,
        granulating: value?.wound_bed_assessment?.tissue_type?.granulating,
        sloughy: value?.wound_bed_assessment?.tissue_type?.sloughy,
        epithelialising:
          value?.wound_bed_assessment?.tissue_type?.epithelialising,
      },
      exudate: {
        level: value?.wound_bed_assessment?.exudate?.level,
        type: value?.wound_bed_assessment?.exudate?.type || [],
      },
      infection: {
        local: value?.wound_bed_assessment?.infection?.local || [],
        spreading: value?.wound_bed_assessment?.infection?.spreading || [],
      },
      swab_taken: value?.wound_bed_assessment?.swab_taken || false,
      swab_result: value?.wound_bed_assessment?.swab_result,
    },
    wound_edge_assessment: {
      maceration: value?.wound_edge_assessment?.maceration,
      undermining: value?.wound_edge_assessment?.undermining,
      dehydration: value?.wound_edge_assessment?.dehydration,
      rolled_edges: value?.wound_edge_assessment?.rolled_edges,
    },
    periwound_skin_assessment: {
      maceration: value?.periwound_skin_assessment?.maceration,
      excoriation: value?.periwound_skin_assessment?.excoriation,
      dry_skin: value?.periwound_skin_assessment?.dry_skin,
      hyperkeratosis: value?.periwound_skin_assessment?.hyperkeratosis,
      callus: value?.periwound_skin_assessment?.callus,
      eczema: value?.periwound_skin_assessment?.eczema,
    },
    management_goals: {
      wound_edge_assessment:
        value?.management_goals?.wound_edge_assessment || [],
      wound_bed_assessment: value?.management_goals?.wound_bed_assessment || [],
      periwound_skin_assessment:
        value?.management_goals?.periwound_skin_assessment || [],
      other_goal: value?.management_goals?.other_goal,
    },
    follow_up: {
      next_visit: value?.follow_up?.next_visit,
      next_visit_objective: value?.follow_up?.next_visit_objective,
      reassessment: value?.follow_up?.reassessment,
      referral: {
        required: value?.follow_up?.referral?.required || false,
        user: value?.follow_up?.referral?.user,
        date: value?.follow_up?.referral?.date,
      },
    },
  }),
  validationSchema: yup.object().shape({
    date: yup.string().required(' '),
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
      image: '/images/wound/skin_tear-category_1a.png',
    },
    {
      label: 'Category 1b',
      description:
        'A skin tear where the edges can be realigned to the normal anatomical position (without undue stretching) and the skin or flap colour is pale, dusky or darkened',
      image: '/images/wound/skin_tear-category_1b.png',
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
      image: '/images/wound/skin_tear-category_2b.png',
    },
    {
      label: 'Category 3 ',
      description: 'A skin tear where the skin flap is completely absent',
      image: '/images/wound/skin_tear-category_3.png',
    },
  ],
  [WoundType.IAD]: [
    {
      label: 'Category 1 - Skin intact',
      image: '/images/wound/iad_category1.png',
    },
    {
      label: 'Category 2',
      image: '/images/wound/iad_category2.png',
    },
    {
      label: 'Category 3',
      image: '/images/wound/iad_category3.png',
    },
  ],
  [WoundType.PRESSURE_INJURY]: [
    {
      label: 'Stage 1',
      description: 'Non-blanchable erythema',
      image: '/images/wound/pressure_injury-stage_1.png',
    },
    {
      label: 'Stage 2',
      description: 'Partial thickness skin loss',
      image: '/images/wound/pressure_injury-stage_2.png',
    },
    {
      label: 'Stage 3',
      description: 'Full thickness skin loss',
      image: '/images/wound/pressure_injury-stage_3.png',
    },
    {
      label: 'Stage 4',
      description: 'Full thickness tissue loss',
      image: '/images/wound/pressure_injury-stage_4.png',
    },
    {
      label: 'Unstageable ',
      description: '',
      image: '/images/wound/pressure_injury-unstageable.png',
    },
    {
      label: 'Suspected Deep Tissue Injury (Depth Unknown)',
      description: '',
      image: '/images/wound/pressure_injury-deep_tissue.png',
    },
  ],
  [WoundType.OTHER]: [],
};
