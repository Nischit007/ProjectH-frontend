import * as yup from 'yup';

import type { DeliriumScreening } from '@/interfaces';

export const DeliriumScreeningFormik = {
  initialValues: (values: Partial<DeliriumScreening>) => {
    return {
      date: values?.date || new Date(),

      // assessment
      age: values?.age ?? false,
      time: values?.time ?? false,
      address: values?.address ?? false,
      year: values?.year ?? false,
      place_name: values?.place_name ?? false,
      recognize_people: values?.recognize_people ?? false,
      birth_date: values?.birth_date ?? false,
      world_war_2_end: values?.world_war_2_end ?? false,
      pm_of_australia: values?.pm_of_australia ?? false,
      count_backwards: values?.count_backwards ?? false,

      // clinical follow-up
      clinical_interpretation: values?.clinical_interpretation ?? false,

      // DRAT
      age_greater_than_70: values?.age_greater_than_70 ?? false,
      visual_impairment: values?.visual_impairment ?? false,
      severe_illness: values?.severe_illness ?? false,
      cognitive_impairment: values?.cognitive_impairment ?? false,
      dehydration: values?.dehydration ?? false,

      // CAM
      acute_onset_and_fluctuating_course:
        values?.acute_onset_and_fluctuating_course ?? 0,
      inattention: values?.inattention ?? 0,
      disorganised_thinking: values?.disorganised_thinking ?? 0,
      altered_level_of_consciousness:
        values?.altered_level_of_consciousness ?? '',
      has_deliruium_symptoms: values?.has_deliruium_symptoms ?? false,
      medical_officer_notified: values?.medical_officer_notified ?? false,
    };
  },
  validationSchema: yup.object().shape({}),
};

export const assignmentQuestions = [
  {
    label: 'How old are you?',
    name: 'age',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'What is the time (nearest hour)?',
    name: 'time',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {},
  {
    label: 'What year is it?',
    name: 'year',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'What is the name of this place?',
    name: 'place_name',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label:
      'Can you recognize two people (e.g., a nurse, doctor, or family member)?',
    name: 'recognize_people',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'What is your date of birth?',
    name: 'birth_date',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'In what year did World War II end?',
    name: 'world_war_2_end',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'Who is the current Prime Minister of Australia?',
    name: 'pm_of_australia',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'Count backwards from 20 to 1.',
    name: 'count_backwards',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label:
      'Can you please repeat the address I gave you earlier? [Expected Answer: "42 Market Street, Melbourne, VIC 3000"]',
    name: 'address',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
];

export const CAMFields = [
  {
    title: 'Acute Onset and Fluctuating Course',
    description:
      'Is there evidence of an acute change in mental status from the patient’s baseline?',
    subDescription:
      'Does the abnormal behaviour tend to come and go or increase and decrease in severity throughout the day?',
    name: 'acute_onset_and_fluctuating_course',
    options: [
      { label: 'Yes', value: 1 },
      { label: 'No', value: 0 },
      { label: 'Uncertain', value: 2 },
    ],
  },
  {
    title: 'Inattention',
    description:
      'Did the patient have difficulty focusing attention during the interview? ',
    subDescription:
      'For example: being easily distracted or having difficulty keeping track of what was being said.',
    name: 'inattention',
    options: [
      { label: 'Yes', value: 1 },
      { label: 'No', value: 0 },
      { label: 'Uncertain', value: 2 },
    ],
  },
  {
    title: 'Disorganised Thinking',
    description: 'Was the patient’s thinking disorganised or unclear?',
    subDescription:
      'For example: rambling or irrelevant conversation, illogical or unclear flow of ideas, or unpredictable switching between topics.',
    name: 'disorganised_thinking',
    options: [
      { label: 'Yes', value: 1 },
      { label: 'No', value: 0 },
      { label: 'Uncertain', value: 2 },
    ],
  },
  {
    title: 'Altered Level of Consciousness',
    description:
      'How would you rate the patient’s level of consciousness overall?',
    subDescription:
      'Altered may include: hyper-alert (vigilant), lethargic, stuporous, comatose, or unclear consciousness.',
    name: 'altered_level_of_consciousness',
    options: [
      { label: 'Normal', value: 'noraml' },
      { label: 'Altered', value: 'altered' },
      { label: 'Uncertain', value: 'uncertain' },
    ],
  },
];
