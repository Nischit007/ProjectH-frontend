import * as yup from 'yup';

import type { ChartGeneric, NeurologicalChart } from '@/interfaces';

export const NeurologicalFormik = {
  initialValues: (values?: Partial<ChartGeneric<NeurologicalChart>>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      date: values?.data?.date || new Date(),
      data: {
        eye_opening: values?.data?.eye_opening,
        verbal_response: values?.data?.verbal_response,
        motor_response: values?.data?.motor_response,
        right_eye_size: values?.data?.right_eye_size,
        left_eye_size: values?.data?.left_eye_size,
        right_eye_reaction: values?.data?.right_eye_reaction,
        left_eye_reaction: values?.data?.left_eye_reaction,
        right_arm: values?.data?.right_arm,
        left_arm: values?.data?.left_arm,
        right_leg: values?.data?.right_leg,
        left_leg: values?.data?.left_leg,
        speech: values?.data?.speech,
        behavior: values?.data?.behavior,
        delirium_indicators: values?.data?.delirium_indicators,
        notes: values?.data?.notes,
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const OptionLabel = {
  eyeOpen: {
    1: 'None',
    2: 'To pain',
    3: 'To speech',
    4: 'Spontaneous',
  },
  verbalResponse: {
    1: 'None',
    2: 'Incomprehensible sounds',
    3: 'Inappropriate words',
    4: 'Confused',
    5: 'Oriented',
  },
  motorResponse: {
    1: 'None',
    2: 'Extension',
    3: 'Abnormal',
    4: 'Withdraws',
    5: 'Localizes',
    6: 'Obeys commands',
  },
};

export const NeurologicalFields = [
  {
    label: 'Eye Opened (E)',
    name: 'data.eye_opening',
    options: [
      { label: OptionLabel.eyeOpen[1], value: 1 },
      { label: OptionLabel.eyeOpen[2], value: 2 },
      { label: OptionLabel.eyeOpen[3], value: 3 },
      { label: OptionLabel.eyeOpen[4], value: 4 },
    ],
  },
  {
    label: 'Verbal Response (V)',
    name: 'data.verbal_response',
    options: [
      { label: 'None', value: 1 },
      { label: 'Incomprehensible sounds', value: 2 },
      { label: 'Inappropriate words', value: 3 },
      { label: 'Confused', value: 4 },
      { label: 'Oriented', value: 5 },
    ],
  },
  {
    label: 'Motor Response (M)',
    name: 'data.motor_response',
    options: [
      { label: 'None', value: 1 },
      { label: 'Extension to pain', value: 2 },
      { label: 'Abnormal flexion', value: 3 },
      { label: 'Withdraws from pain', value: 4 },
      { label: 'Localizes pain', value: 5 },
      { label: 'Obeys commands', value: 6 },
    ],
  },
];
