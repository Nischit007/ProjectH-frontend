import * as yup from 'yup';

import type { IAbbey } from '@/interfaces';

export const AbbeyPainFormik = {
  initialValues: (values: Partial<IAbbey>) => {
    return {
      date: values?.date,  
      vocalisation: values?.vocalisation,
      facial_expression: values?.facial_expression,
      body_language_change: values?.body_language_change,
      behavioural_change: values?.behavioural_change,
      physiological_change: values?.physiological_change,
      physical_change: values?.physical_change,
      action_taken:values?.action_taken || [],
      type_of_pain:values?.type_of_pain,
      notes:values?.notes,
    };
  },
  validationSchema: yup.object().shape({}),
};

export const AbbeyPainFields = [
  {
    label:
      'Vocalisation (eg. whipering, groaning, crying)',
    name: 'vocalisation',
    options: [
      { label: 'Absent', value: 0 },
      { label: 'Mild', value: 1 },
      { label: 'Moderate', value: 2 },
      { label: 'Severe', value: 3 },
    ],
  },
  {
    label: ' Facial Expression (eg. looking tense, frowning, grimacing, looking frightened)',
    name: 'facial_expression',
    options: [
        { label: 'Absent', value: 0 },
        { label: 'Mild', value: 1 },
        { label: 'Moderate', value: 2 },
        { label: 'Severe', value: 3 },
    ],
  },
  {
    label: 'Change in Body Language (eg. fidgeting, rocking, guarding part of body, withdrawn)',
    name: 'body_language_change',
    options: [
        { label: 'Absent', value: 0 },
        { label: 'Mild', value: 1 },
        { label: 'Moderate', value: 2 },
        { label: 'Severe', value: 3 },
    ],
  },
  {
    label:
      'Behavioural Change (eg. increased confusion, refusing to eat, alteration in usual patterns)',
    name: 'behavioural_change',
    options: [
        { label: 'Absent', value: 0 },
        { label: 'Mild', value: 1 },
        { label: 'Moderate', value: 2 },
        { label: 'Severe', value: 3 },
    ],
  },
  {
    label: 'Physiological Change (eg. temperature, pulse or blood pressure outside normal limits, perspiring, flushing or pallor)',
    name: 'physiological_change',
    options: [
        { label: 'Absent', value: 0 },
        { label: 'Mild', value: 1 },
        { label: 'Moderate', value: 2 },
        { label: 'Severe', value: 3 },
    ],
  },
  {
    label: 'Physical Changes (eg. skin tears, pressure areas, arthritis, contractures, previous injuries)',
    name: 'physical_change',
    options: [
        { label: 'Absent', value: 0 },
        { label: 'Mild', value: 1 },
        { label: 'Moderate', value: 2 },
        { label: 'Severe', value: 3 },
    ],
  },
];


