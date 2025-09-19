import * as yup from 'yup';
import {
  OralHealthAssessmentStatus,
  type Form,
  type OralHealthAssessment,
} from '@/interfaces';

export const OralHealthAssessmentFormik = {
  initialValues: (values?: Form<OralHealthAssessment>) => {
    return {
      date: values?.date || new Date(),
      data: {
        lips: values?.data?.lips,
        tongue: values?.data?.tongue,
        gums_and_tissue: values?.data?.gums_and_tissue,
        saliva: values?.data?.saliva,
        natural_teeth: values?.data?.natural_teeth,
        dentrues: values?.data?.dentrues,
        oral_cleanliness: values?.data?.oral_cleanliness,
        dental_pain: values?.data?.dental_pain,

        // inverventions and strategies
        immediate_nursing_actions:
          values?.data?.immediate_nursing_actions || [],
        customer_wishes_preferences:
          values?.data?.customer_wishes_preferences || [],
        interventions_strategies: values?.data?.interventions_strategies || [],

        //  Person centred goals
        short_term_goals: values?.data?.short_term_goals || [],
        long_term_goals: values?.data?.long_term_goals || [],
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const adlQuestions = [
  {
    label: 'Lips',
    name: 'data.lips',
    options: [
      {
        label: 'Healthy: Smooth, pink, moist',
        value: OralHealthAssessmentStatus.HEALTHY,
      },
      {
        label: 'Changes: Dry, chapped, red at corners',
        value: OralHealthAssessmentStatus.CHANGES,
      },
      {
        label:
          'Unhealthy: Swelling or lump, red/ white/ulcerated bleeding/ulcerated at corners',
        value: OralHealthAssessmentStatus.UNHEALTHY,
      },
    ],
  },
  {
    label: 'Tongue',
    name: 'data.tongue',
    options: [
      {
        label: 'Healthy: Normal moist, pink, roughness,pink',
        value: OralHealthAssessmentStatus.HEALTHY,
      },
      {
        label: 'Changes: Patchy, coated, fissured,red',
        value: OralHealthAssessmentStatus.CHANGES,
      },
      {
        label: 'Unhealthy: Patch that is red/white, swollen, ulcerated',
        value: OralHealthAssessmentStatus.UNHEALTHY,
      },
    ],
  },
  {
    label: 'Gums & Oral Tissue',
    name: 'data.gums_and_tissue',
    options: [
      {
        label: 'Healthy: Pink, moist, smooth, no bleeding',
        value: OralHealthAssessmentStatus.HEALTHY,
      },
      {
        label:
          'Changes: Dry, shiny, rough, red, swollen, sore, one ulcer/sore spot, sore under dentures',
        value: OralHealthAssessmentStatus.CHANGES,
      },
      {
        label:
          'Unhealthy: Swollen, bleeding,ulcers, red/white patches, generalised redness under dentures',
        value: OralHealthAssessmentStatus.UNHEALTHY,
      },
    ],
  },
  {
    label: 'Saliva',
    name: 'data.saliva',
    options: [
      {
        label: 'Healthy: Free-flowing, Moist tissues watery',
        value: OralHealthAssessmentStatus.HEALTHY,
      },
      {
        label:
          'Changes: Dry, Sticky tissues, resident thinks they have a dry mouth, little saliva present',
        value: OralHealthAssessmentStatus.CHANGES,
      },
      {
        label:
          'Unhealthy: Tissues parched and red, very little/ no saliva present, resident thinks they have a dry mouth, thick saliva',
        value: OralHealthAssessmentStatus.UNHEALTHY,
      },
    ],
  },
  {
    label: 'Natural Teeth',
    name: 'data.natural_teeth',
    options: [
      {
        label: 'Healthy: No decayed/broken teeth',
        value: OralHealthAssessmentStatus.HEALTHY,
      },
      {
        label:
          'Changes: 1–3 decayed or broken teeth/roots or teeth very worn down',
        value: OralHealthAssessmentStatus.CHANGES,
      },
      {
        label:
          'Unhealthy: 4+ decayed or broken teeth/roots or fewer than 4 teeth, or very worn down teeth',
        value: OralHealthAssessmentStatus.UNHEALTHY,
      },
    ],
  },
  {
    label: 'Dentures',
    name: 'data.dentrue',
    options: [
      {
        label: 'Healthy: No broken areas or teeth, worn regularly, and named',
        value: OralHealthAssessmentStatus.HEALTHY,
      },
      {
        label:
          'Changes: 1 broken area or tooth or worn 1-2 hours per day only or not named',
        value: OralHealthAssessmentStatus.CHANGES,
      },
      {
        label:
          'Unhealthy: 1 or more broken areas or teeth, denture missing/not worn, needs adhesive or not named',
        value: OralHealthAssessmentStatus.UNHEALTHY,
      },
    ],
  },
  {
    label: 'Oral Cleanliness',
    name: 'data.oral_cleanliness',
    options: [
      {
        label:
          'Healthy: Clean and no food particles or tartar in mouth or on dentures',
        value: OralHealthAssessmentStatus.HEALTHY,
      },
      {
        label:
          'Changes: Food, tartar, plaque 1-2 areas of mouth, or on small area of dentures',
        value: OralHealthAssessmentStatus.CHANGES,
      },
      {
        label:
          'Unhealthy: Food particles, tartar, plaque most areas of mouth, or on most of dentures',
        value: OralHealthAssessmentStatus.UNHEALTHY,
      },
    ],
  },
  {
    label: 'Dental Pain',
    name: 'data.dental_pain',
    options: [
      {
        label:
          'Healthy: No behavioural, verbal or physical signs of dental pain',
        value: OralHealthAssessmentStatus.HEALTHY,
      },
      {
        label:
          'Changes: Verbal &/or behavioural signs of pain such as pulling at face, chewing lips, not eating, changed behaviour.',
        value: OralHealthAssessmentStatus.CHANGES,
      },
      {
        label:
          'Unhealthy: Physical pain signs (swelling of cheek or gum, broken teeth, ulcers), as well as verbal &/or behavioural signs (pulling at face, not eating, changed behaviour)',
        value: OralHealthAssessmentStatus.UNHEALTHY,
      },
    ],
  },
];
