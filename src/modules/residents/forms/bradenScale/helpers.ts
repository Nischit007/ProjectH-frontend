import * as yup from 'yup';
import type { BradenScale, Form } from '@/interfaces';

export const BradenScaleFormik = {
  initialValues: (values?: Form<BradenScale>) => {
    return {
      date: values?.date || new Date(),
      data: {
        sensor_perception: values?.data?.sensor_perception,
        moisture: values?.data?.moisture,
        activity: values?.data?.activity,
        mobility: values?.data?.mobility,
        nutrition: values?.data?.nutrition,
        friction_and_shear: values?.data?.friction_and_shear,
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const bradenScaleFields = [
  {
    key: 'data.sensor_perception',
    label:
      'Sensory Perception (Ability to respond meaningfully to pressure-related discomfort)',
    options: [
      {
        value: 1,
        label:
          'Completely Limited – Unresponsive to painful stimuli or limited ability to feel pain over most of body.',
      },
      {
        value: 2,
        label:
          'Very Limited – Responds only to painful stimuli or sensory impairment limits ability to feel pain over ½ body.',
      },
      {
        value: 3,
        label:
          'Slightly Limited – Responds to verbal commands but may not communicate discomfort; some sensory impairment in 1–2 limbs.',
      },
      {
        value: 4,
        label:
          'No Impairment – Responds to verbal commands; no sensory deficit.',
      },
    ],
  },
  {
    key: 'data.moisture',
    label: 'Moisture (Degree to which skin is exposed to moisture)',
    options: [
      {
        value: 1,
        label:
          'Constantly Moist – Skin kept moist almost constantly; damp when moved.',
      },
      {
        value: 2,
        label:
          'Often Moist – Skin often moist; linen changed at least once per shift.',
      },
      {
        value: 3,
        label:
          'Occasionally Moist – Skin occasionally moist; extra linen change ~1x per day.',
      },
      {
        value: 4,
        label: 'Rarely Moist – Skin usually dry; routine linen changes only.',
      },
    ],
  },
  {
    key: 'data.activity',
    label: 'Activity (Degree of physical activity)',
    options: [
      { value: 1, label: 'Bedfast – Confined to bed.' },
      { value: 2, label: 'Chairfast – Walk extremely limited or nonexistent.' },
      {
        value: 3,
        label:
          'Walks Occasionally – Very short distances, spends majority of time in bed or chair.',
      },
      {
        value: 4,
        label: 'Walks Frequently – Walks inside and outside room regularly.',
      },
    ],
  },
  {
    key: 'data.mobility',
    label: 'Mobility (Ability to change and control body position)',
    options: [
      {
        value: 1,
        label:
          'Completely Immobile – Cannot change body position without assistance.',
      },
      {
        value: 2,
        label:
          'Very Limited – Occasional slight changes but not frequent or significant.',
      },
      {
        value: 3,
        label:
          'Slightly Limited – Makes frequent slight changes independently.',
      },
      {
        value: 4,
        label: 'No Limitations – Makes major frequent changes independently.',
      },
    ],
  },
  {
    key: 'data.nutrition',
    label:
      'Nutrition (Usual food intake pattern 1 NPO: Nothing by mouth. IV: Intravenously. 3 TPN: Total parenteral nutrition.)',
    options: [
      {
        value: 1,
        label:
          'Very Poor – Never eats a complete meal; poor intake; on NPO/clear liquid/IV > 5 days.',
      },
      {
        value: 2,
        label:
          'Probably Inadequate – Rarely eats whole meals; 3 servings protein/day; occasional supplement or suboptimal tube feeding.',
      },
      {
        value: 3,
        label:
          'Adequate – Eats > half of meals; 4 servings protein/day; on tube feeding/TPN meeting most needs.',
      },
      {
        value: 4,
        label:
          'Excellent – Eats most meals; >4 servings protein/day; eats between meals; no supplement required.',
      },
    ],
  },
  {
    key: 'data.friction_and_shear',
    label: 'Friction and Shear',
    options: [
      {
        value: 1,
        label:
          'Problem – Requires moderate to max assistance in moving; frequent sliding; spasticity or agitation leads to friction.',
      },
      {
        value: 2,
        label:
          'Potential Problem – Moves feebly or needs minimal assist; occasional sliding.',
      },
      {
        value: 3,
        label:
          'No Apparent Problem – Moves independently and maintains good position.',
      },
    ],
  },
];
