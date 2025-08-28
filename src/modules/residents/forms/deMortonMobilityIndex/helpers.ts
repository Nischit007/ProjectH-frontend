import * as yup from 'yup';
import type { DeMortonMobility } from '@/interfaces';

export const DeMortonMobilityFormik = {
  initialValues: (values: Partial<DeMortonMobility>) => {
    return {
      date: values?.date,
      // Bed Mobility
      bridge: values?.bridge,
      roll_onto_side: values?.roll_onto_side,
      lying_to_sitting: values?.lying_to_sitting,

      // Chair Mobility
      sit_unsupported_in_chair: values?.sit_unsupported_in_chair,
      sit_to_stand_from_chair: values?.sit_to_stand_from_chair,
      sit_to_stand_without_arms: values?.sit_to_stand_without_arms,

      // Static Balance
      stand_unsupported: values?.stand_unsupported,
      stand_feet_together: values?.stand_feet_together,
      stand_on_toes: values?.stand_on_toes,
      tandem_stand_eyes_closed: values?.tandem_stand_eyes_closed,

      // Walking Ability
      gait_aid_used: values?.gait_aid_used,
      walking_distance: values?.walking_distance,
      walking_independence: values?.walking_independence,

      // Dynamic Balance
      pick_up_pen: values?.pick_up_pen,
      walks_backwards: values?.walks_backwards,
      jump: values?.jump,
    };
  },
  validationSchema: yup.object().shape({}),
};

export const mobilityAssessmentFields = {
  'Bed Mobility': [
    {
      label: 'Bridge',
      description:
        'Resident is lying supine and is asked to bend their knees and lift their bottom clear of the bed. ',
      name: 'bridge',
      options: [
        { label: 'Unable', value: 0 },
        { label: 'Able', value: 1 },
      ],
    },
    {
      label: 'Roll onto side',
      description:
        'Resident is lying supine and is asked to roll onto one side without external assistance.',
      name: 'roll_onto_side',
      options: [
        { label: 'Unable', value: 0 },
        { label: 'Able', value: 1 },
      ],
    },
    {
      label: 'Lying to sitting',
      description:
        'Resident is lying supine and is asked to sit up over the edge of the bed.',
      name: 'lying_to_sitting',
      options: [
        { label: 'Unable', value: 0 },
        { label: 'Minimal Assist / Supervision', value: 1 },
        { label: 'Independent', value: 2 },
      ],
    },
  ],
  'Chair Mobility': [
    {
      label: 'Sit unsupported in chair',
      description:
        'Resident is asked to maintain sitting balance for 10 seconds while seated on a chair, without holding armrests, slumping, or swaying. Knees and feet are placed together; feet may rest on the floor. ',
      name: 'sit_unsupported_in_chair',
      options: [
        { label: 'Unable', value: 0 },
        { label: 'Able (10 seconds)', value: 1 },
      ],
    },
    {
      label: 'Sit to stand from chair',
      name: 'sit_to_stand_from_chair',
      description:
        'Resident is asked to rise from sitting to standing using the armrests of the chair. ',
      options: [
        { label: 'Unable', value: 0 },
        { label: 'Minimal Assist / Supervision', value: 1 },
        { label: 'Independent', value: 2 },
      ],
    },
    {
      label: 'Sit to stand without using arms',
      name: 'sit_to_stand_without_arms',
      description:
        'Resident is asked to stand with their arms crossed over their chest. ',
      options: [
        { label: 'Unable', value: 0 },
        { label: 'Able', value: 1 },
      ],
    },
  ],
  'Static Balance (No Gait Aid)': [
    {
      label: 'Stand unsupported',
      name: 'stand_unsupported',
      description:
        'The resident is asked if they can stand for 10 seconds without external support. ',
      options: [
        { label: 'Unable', value: 0 },
        { label: '10 seconds', value: 1 },
      ],
    },
    {
      label: 'Stand feet together',
      name: 'stand_feet_together',
      description:
        'The resident is asked if, for 10 seconds, they can stand with their feet together. ',
      options: [
        { label: 'Unable', value: 0 },
        { label: '10 seconds', value: 1 },
      ],
    },
    {
      label: 'Stand on toes',
      name: 'stand_on_toes',
      description:
        'The resident is asked if they can stand on their toes for 10 seconds. ',
      options: [
        { label: 'Unable', value: 0 },
        { label: '10 seconds', value: 1 },
      ],
    },
    {
      label: 'Tandem stand with eyes closed',
      name: 'tandem_stand_eyes_closed',
      description:
        'The resident is asked to place the heel of one foot directly in front of the other with eyes closed for 10 seconds. ',
      options: [
        { label: 'Unable', value: 0 },
        { label: '10 seconds', value: 1 },
      ],
    },
  ],
  'Walking Ability': [
    {
      label: 'Walking Distance (+/– Gait Aid)',
      description:
        'Resident is asked to walk with their current gait aid to the point they can reach without resting. If two gait aids are suitable, the more independent one should be used. Testing stops if the resident rests or reaches 50m.',
      name: 'walking_distance',
      options: [
        { label: 'Unable / 5 metres', value: 0 },
        { label: '10 to 20 metres', value: 1 },
        { label: '50 metres', value: 2 },
      ],
    },
    {
      label: 'Walking Independence',
      name: 'walking_independence',
      description:
        'Independence is assessed over the resident’s maximum walking distance up to 50m (from Item 11).',
      options: [
        { label: 'Unable / Minimal Assist / Supervision', value: 0 },
        { label: 'Independent with gait aid', value: 1 },
        { label: 'Independent without gait aid', value: 2 },
      ],
    },
  ],
  'Dynamic Balance (No Gait Aid)': [
    {
      label: 'Pick up pen from floor',
      description:
        'A pen is placed 5 cm in front of the resident’s feet in standing. The resident is asked to pick it up off the floor. ',
      name: 'pick_up_pen',
      options: [
        { label: 'Unable', value: 0 },
        { label: 'Able', value: 1 },
      ],
    },
    {
      label: 'Walks 4 steps backwards',
      description:
        'Resident is asked to walk backward 4 steps and remain steady throughout. ',
      name: 'walks_backwards',
      options: [
        { label: 'Unable', value: 0 },
        { label: 'Able', value: 1 },
      ],
    },
    {
      label: 'Jump',
      name: 'jump',
      description:
        'Resident is asked to jump, with both feet clearing the ground and remaining steady throughout. ',
      options: [
        { label: 'Unable', value: 0 },
        { label: 'Able', value: 1 },
      ],
    },
  ],
};

export function convertDEMMIScore(rawScore: number): number {
  const conversionTable: Record<number, number> = {
    0: 0,
    1: 8,
    2: 15,
    3: 20,
    4: 24,
    5: 27,
    6: 30,
    7: 33,
    8: 36,
    9: 39,
    10: 41,
    11: 44,
    12: 48,
    13: 53,
    14: 57,
    15: 62,
    16: 67,
    17: 74,
    18: 85,
    19: 100,
  };

  return conversionTable?.[rawScore];
}
