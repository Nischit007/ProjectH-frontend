import * as yup from 'yup';

import type { ChartGeneric, IAbbey } from '@/interfaces';

export const AbbeyPainFormik = {
  initialValues: (values?: Partial<ChartGeneric<IAbbey>>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      date: values?.date || new Date(),
      data: {
        vocalisation: values?.data?.vocalisation,
        facial_expression: values?.data?.facial_expression,
        body_language_change: values?.data?.body_language_change,
        behavioural_change: values?.data?.behavioural_change,
        physiological_change: values?.data?.physiological_change,
        physical_change: values?.data?.physical_change,
        action_taken: values?.data?.action_taken || [],
        type_of_pain: values?.data?.type_of_pain,
        notes: values?.data?.notes,
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const OptionLabels = {
  0: 'Abset',
  1: 'Mild',
  2: 'Moderate',
  3: 'Severe',
};

export const AbbeyPainFields = [
  {
    label: 'Vocalisation (eg. whipering, groaning, crying)',
    name: 'data.vocalisation',
    options: [
      { label: OptionLabels[0], value: 0 },
      { label: OptionLabels[1], value: 1 },
      { label: OptionLabels[2], value: 2 },
      { label: OptionLabels[3], value: 3 },
    ],
  },
  {
    label:
      ' Facial Expression (eg. looking tense, frowning, grimacing, looking frightened)',
    name: 'data.facial_expression',
    options: [
      { label: OptionLabels[0], value: 0 },
      { label: OptionLabels[1], value: 1 },
      { label: OptionLabels[2], value: 2 },
      { label: OptionLabels[3], value: 3 },
    ],
  },
  {
    label:
      'Change in Body Language (eg. fidgeting, rocking, guarding part of body, withdrawn)',
    name: 'data.body_language_change',
    options: [
      { label: OptionLabels[0], value: 0 },
      { label: OptionLabels[1], value: 1 },
      { label: OptionLabels[2], value: 2 },
      { label: OptionLabels[3], value: 3 },
    ],
  },
  {
    label:
      'Behavioural Change (eg. increased confusion, refusing to eat, alteration in usual patterns)',
    name: 'data.behavioural_change',
    options: [
      { label: OptionLabels[0], value: 0 },
      { label: OptionLabels[1], value: 1 },
      { label: OptionLabels[2], value: 2 },
      { label: OptionLabels[3], value: 3 },
    ],
  },
  {
    label:
      'Physiological Change (eg. temperature, pulse or blood pressure outside normal limits, perspiring, flushing or pallor)',
    name: 'data.physiological_change',
    options: [
      { label: OptionLabels[0], value: 0 },
      { label: OptionLabels[1], value: 1 },
      { label: OptionLabels[2], value: 2 },
      { label: OptionLabels[3], value: 3 },
    ],
  },
  {
    label:
      'Physical Changes (eg. skin tears, pressure areas, arthritis, contractures, previous injuries)',
    name: 'data.physical_change',
    options: [
      { label: OptionLabels[0], value: 0 },
      { label: OptionLabels[1], value: 1 },
      { label: OptionLabels[2], value: 2 },
      { label: OptionLabels[3], value: 3 },
    ],
  },
];
