import * as yup from 'yup';

import type { ModifiedResidentForm } from '@/interfaces';

export const ModifiedResidentFormik = {
  initialValues: (values: Partial<ModifiedResidentForm>) => {
    return {
      pain_assessment: {
        pain_check: values?.pain_assessment?.pain_check || false,
        pain_type: values?.pain_assessment?.pain_type || [],
        movement_observation:
          values?.pain_assessment?.movement_observation || [],
        have_any_pain: values?.pain_assessment?.have_any_pain || false,
        pain_location: values?.pain_assessment?.pain_location,
        how_bad_was_pain: values?.pain_assessment?.how_bad_was_pain,
        comment: values?.pain_assessment?.comment,
      },
      detailed_pain_assessment: {
        about_all_pain: values?.detailed_pain_assessment?.about_all_pain || [],
        pain_felt: values?.detailed_pain_assessment?.pain_felt,
        worst_pain_experience:
          values?.detailed_pain_assessment?.worst_pain_experience,
        least_pain_experience:
          values?.detailed_pain_assessment?.least_pain_experience,
        pain_right_now: values?.detailed_pain_assessment?.pain_right_now,
        comment: values?.detailed_pain_assessment?.comment,
      },

      pain_impact_on_walking_ability: values?.pain_impact_on_walking_ability,
      general_activity: values?.general_activity,
      interactions_with_other_people: values?.interactions_with_other_people,
      comment: values?.comment,

      pain_management: {
        interventions_applied:
          values?.pain_management?.interventions_applied || [],
        immediate_action_taken: values?.pain_management?.immediate_action_taken,
        effectiveness_of_the_interventions:
          values?.pain_management?.effectiveness_of_the_interventions,
        comment: values?.pain_management?.comment,
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const PainImpactFields = [
  {
    label:
      'In the past 24 hours, how much has pain affected your walking ability?',
    name: 'pain_impact_on_walking_ability',
    options: [
      { label: 'No Effect', value: 0 },
      { label: 'Mild Effect', value: 1 },
      { label: 'Moderate Effect', value: 2 },
      { label: 'Severe Effect', value: 3 },
    ],
  },
  {
    label:
      'In the past 24 hours, how much has pain affected your general daily activities?',
    name: 'general_activity',
    options: [
      { label: 'No Effect', value: 0 },
      { label: 'Mild Effect', value: 1 },
      { label: 'Moderate Effect', value: 2 },
      { label: 'Severe Effect', value: 3 },
    ],
  },
  {
    label:
      'In the past 24 hours, how much has pain affected your interactions with others?',
    name: 'interactions_with_other_people',
    options: [
      { label: 'No Effect', value: 0 },
      { label: 'Mild Effect', value: 1 },
      { label: 'Moderate Effect', value: 2 },
      { label: 'Severe Effect', value: 3 },
    ],
  },
];

export const PainType = [
  'Headache',
  'Back Pain',
  'Joint Pain',
  'Muscle Pain',
  'Abdominal Pain',
];

export const MovementsObserved = [
  'Walking',
  'Rising to standing position',
  'Sitting down',
  'Turning in bed',
  'Bending',
  'Raising arms',
  'Raising legs',
];

export const PainDescription = [
  'Head',
  'Neck',
  'Shoulder',
  'Back',
  'Hip',
  'Knee',
  'Abdomen',
  'Arm',
  'Leg',
  'Foot',
];

export const InterventionsApplied = [
  'Medication given',
  'Position change',
  'Heat pack applied',
  'Cold pack applied',
  'Massage/Physical therapy',
  'Relaxation techniques',
  'Distraction (e.g., TV, music)',
  'Reassurance provided',
];

export const EffectivenessIntervention = [
  'Effective – Pain relieved',
  'Partially effective – Pain reduced',
  'Not effective – No change',
  ' Made pain worse',
];
