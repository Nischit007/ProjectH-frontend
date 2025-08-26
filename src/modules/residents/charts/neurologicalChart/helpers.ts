import * as yup from 'yup';

import type {NeurologicalChart } from '@/interfaces';

export const NeurologicalFormik = {
  initialValues: (values: Partial<NeurologicalChart>) => {
    return {
      date: values?.date,  
      eye_opening: values?.eye_opening,
      verbal_response: values?.verbal_response,
      motor_response: values?.motor_response,
      right_eye_size: values?.right_eye_size,
      left_eye_size: values?.left_eye_size,
      right_eye_reaction: values?.right_eye_reaction,
      left_eye_reaction: values?.left_eye_reaction,
      right_arm:values?.right_arm ,
      left_arm:values?.left_arm,
      right_leg:values?.right_leg ,
      left_leg:values?.left_leg,
      speech:values?.speech ,
      behavior:values?.behavior,
      delirium_indicators:values?.delirium_indicators,
      notes:values?.notes,
    };
  },
  validationSchema: yup.object().shape({}),
};

export const NeurologicalFields = [    
  
  {
    label:
      'Eye Opened (E)',
    name: 'eye_opening',
    options: [
      { label: 'None', value: 1 },
      { label: 'To pain', value: 2 },
      { label: 'To speech', value: 3 },
      { label: 'Spontaneous', value: 4 },
    ],
  },

  {
    label: 'Verbal Response (V)',         
    name: 'verbal_response',
    options: [
        { label: 'None', value: 1 },
        { label: 'Incomprehensible sounds', value: 2 },
        { label: 'Inappropriate words', value: 3 },
        { label: 'Confused', value: 4 },
        { label: ' Oriented', value: 5 },
    ],
  },
  {
    label: 'Motor Response (M)',
    name: 'motor_response',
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