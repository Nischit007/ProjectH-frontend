import * as yup from 'yup';

import type { Form, ModifiedResidentForm } from '@/interfaces';

export const ModifiedResidentFormik = {
  initialValues: (values?: Form<ModifiedResidentForm>) => {
    return {
      date: values?.date || new Date(),
      data: {
        pain_assessment: {
          pain_check: values?.data?.pain_assessment?.pain_check || false,
          pain_type: values?.data?.pain_assessment?.pain_type || [],
          movement_observation:
            values?.data?.pain_assessment?.movement_observation || [],
          have_any_pain: values?.data?.pain_assessment?.have_any_pain || false,
          pain_location: values?.data?.pain_assessment?.pain_location,
          how_bad_was_pain: values?.data?.pain_assessment?.how_bad_was_pain,
          comment: values?.data?.pain_assessment?.comment,
        },
        detailed_pain_assessment: {
          about_all_pain:
            values?.data?.detailed_pain_assessment?.about_all_pain || [],
          pain_felt: values?.data?.detailed_pain_assessment?.pain_felt,
          worst_pain_experience:
            values?.data?.detailed_pain_assessment?.worst_pain_experience,
          least_pain_experience:
            values?.data?.detailed_pain_assessment?.least_pain_experience,
          pain_right_now:
            values?.data?.detailed_pain_assessment?.pain_right_now,
          comment: values?.data?.detailed_pain_assessment?.comment,
        },

        pain_impact_on_walking_ability:
          values?.data?.pain_impact_on_walking_ability,
        general_activity: values?.data?.general_activity,
        interactions_with_other_people:
          values?.data?.interactions_with_other_people,
        comment: values?.data?.comment,

        pain_management: {
          interventions_applied:
            values?.data?.pain_management?.interventions_applied || [],
          immediate_action_taken:
            values?.data?.pain_management?.immediate_action_taken,
          effectiveness_of_the_interventions:
            values?.data?.pain_management?.effectiveness_of_the_interventions ||
            [],
          comment: values?.data?.pain_management?.comment,
        },
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const PainImpactFields = [
  {
    label:
      'In the past 24 hours, how much has pain affected your walking ability?',
    name: 'data.pain_impact_on_walking_ability',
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
    name: 'data.general_activity',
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
    name: 'data.interactions_with_other_people',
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
