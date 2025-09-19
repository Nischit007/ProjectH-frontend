import * as yup from 'yup';

import type { DeliriumScreening, Form } from '@/interfaces';

export const DeliriumScreeningFormik = {
  initialValues: (values?: Form<DeliriumScreening>) => {
    return {
      date: values?.date || new Date(),
      data: {
        // assessment
        age: values?.data?.age ?? false,
        time: values?.data?.time ?? false,
        address: values?.data?.address ?? false,
        year: values?.data?.year ?? false,
        place_name: values?.data?.place_name ?? false,
        recognize_people: values?.data?.recognize_people ?? false,
        birth_date: values?.data?.birth_date ?? false,
        world_war_2_end: values?.data?.world_war_2_end ?? false,
        pm_of_australia: values?.data?.pm_of_australia ?? false,
        count_backwards: values?.data?.count_backwards ?? false,

        // clinical follow-up
        clinical_interpretation: values?.data?.clinical_interpretation ?? false,

        // DRAT
        age_greater_than_70: values?.data?.age_greater_than_70 ?? false,
        visual_impairment: values?.data?.visual_impairment ?? false,
        severe_illness: values?.data?.severe_illness ?? false,
        cognitive_impairment: values?.data?.cognitive_impairment ?? false,
        dehydration: values?.data?.dehydration ?? false,

        // CAM
        acute_onset_and_fluctuating_course:
          values?.data?.acute_onset_and_fluctuating_course ?? 0,
        inattention: values?.data?.inattention ?? 0,
        disorganised_thinking: values?.data?.disorganised_thinking ?? 0,
        altered_level_of_consciousness:
          values?.data?.altered_level_of_consciousness ?? '',
        has_deliruium_symptoms: values?.data?.has_deliruium_symptoms ?? false,
        medical_officer_notified:
          values?.data?.medical_officer_notified ?? false,
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const assignmentQuestions = [
  {
    label: 'How old are you?',
    name: 'data.age',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'What is the time (nearest hour)?',
    name: 'data.time',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {},
  {
    label: 'What year is it?',
    name: 'data.year',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'What is the name of this place?',
    name: 'data.place_name',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label:
      'Can you recognize two people (e.g., a nurse, doctor, or family member)?',
    name: 'data.recognize_people',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'What is your date of birth?',
    name: 'data.birth_date',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'In what year did World War II end?',
    name: 'data.world_war_2_end',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'Who is the current Prime Minister of Australia?',
    name: 'data.pm_of_australia',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label: 'Count backwards from 20 to 1.',
    name: 'data.count_backwards',
    options: [
      { label: 'Correct', value: true },
      { label: 'Incorrect', value: false },
    ],
  },
  {
    label:
      'Can you please repeat the address I gave you earlier? [Expected Answer: "42 Market Street, Melbourne, VIC 3000"]',
    name: 'data.address',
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
    name: 'data.acute_onset_and_fluctuating_course',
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
    name: 'data.inattention',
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
    name: 'data.disorganised_thinking',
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
    name: 'data.altered_level_of_consciousness',
    options: [
      { label: 'Normal', value: 'noraml' },
      { label: 'Altered', value: 'altered' },
      { label: 'Uncertain', value: 'uncertain' },
    ],
  },
];
