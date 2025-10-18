import * as yup from 'yup';
import type { BarthelIndex, Form } from '@/interfaces';

export const BarthelIndexFormik = {
  initialValues: (values?: Form<BarthelIndex>) => {
    return {
      date: values?.date || new Date(),
      data: {
        feeding: values?.data?.feeding,
        bathing: values?.data?.bathing,
        grooming: values?.data?.grooming,
        dressing: values?.data?.dressing,
        bowels: values?.data?.bowels,
        bladder: values?.data?.bladder,
        toilet_use: values?.data?.toilet_use,
        transfers: values?.data?.transfers,
        mobility: values?.data?.mobility,
        stairs: values?.data?.stairs,
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const adlQuestions = [
  {
    label: 'FEEDING',
    name: 'data.feeding',
    options: [
      { label: 'unable', value: 0 },
      { label: 'needs help cutting / modified diet', value: 5 },
      { label: 'independent', value: 10 },
    ],
  },
  {
    label: 'BATHING',
    name: 'data.bathing',
    options: [
      { label: 'dependent', value: 0 },
      { label: 'independent (or in shower)', value: 5 },
    ],
  },
  {
    label: 'GROOMING',
    name: 'data.grooming',
    options: [
      { label: 'needs help with personal care', value: 0 },
      { label: 'independent face/hair/teeth/shaving', value: 5 },
    ],
  },
  {
    label: 'DRESSING',
    name: 'data.dressing',
    options: [
      { label: 'dependent', value: 0 },
      { label: 'needs help, can do about half unaided', value: 5 },
      { label: 'independent (buttons, zips, laces, etc.)', value: 10 },
    ],
  },
  {
    label: 'BOWELS',
    name: 'data.bowels',
    options: [
      { label: 'incontinent / needs enemas', value: 0 },
      { label: 'occasional accident', value: 5 },
      { label: 'continent', value: 10 },
    ],
  },
  {
    label: 'BLADDER',
    name: 'data.bladder',
    options: [
      { label: 'incontinent or catheterized & unable to manage', value: 0 },
      { label: 'occasional accident', value: 5 },
      { label: 'continent', value: 10 },
    ],
  },
  {
    label: 'TOILET USE',
    name: 'data.toilet_use',
    options: [
      { label: 'dependent', value: 0 },
      { label: 'needs some help', value: 5 },
      { label: 'independent (on/off, dressing, wiping)', value: 10 },
    ],
  },
  {
    label: 'TRANSFERS (BED TO CHAIR AND BACK)',
    name: 'data.transfers',
    options: [
      { label: 'unable, no sitting balance', value: 0 },
      { label: 'major help (one or two persons, physical)', value: 5 },
      { label: 'minor help (verbal or physical)', value: 10 },
      { label: 'independent', value: 15 },
    ],
  },
  {
    label: 'MOBILITY (ON LEVEL SURFACES)',
    name: 'data.mobility',
    options: [
      { label: 'immobile or < 50 yards', value: 0 },
      { label: 'wheelchair independent > 50 yards', value: 5 },
      { label: 'walks with help > 50 yards', value: 10 },
      { label: 'independent > 50 yards (aid allowed)', value: 15 },
    ],
  },
  {
    label: 'STAIRS',
    name: 'data.stairs',
    options: [
      { label: 'unable', value: 0 },
      { label: 'needs help', value: 5 },
      { label: 'independent', value: 10 },
    ],
  },
];
