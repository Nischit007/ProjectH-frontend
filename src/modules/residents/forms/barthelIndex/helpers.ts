import * as yup from 'yup';
import type { BarthelIndex } from '@/interfaces';

export const BarthelIndexFormik = {
  initialValues: (values: Partial<BarthelIndex>) => {
    return {
      date: values?.date || new Date(),
      feeding: values?.feeding,
      bathing: values?.bathing,
      grooming: values?.grooming,
      dressing: values?.dressing,
      bowels: values?.bowels,
      bladder: values?.bladder,
      toilet_use: values?.toilet_use,
      transfers: values?.transfers,
      mobility: values?.mobility,
      stairs: values?.stairs,
    };
  },
  validationSchema: yup.object().shape({}),
};

export const adlQuestions = [
  {
    label: 'FEEDING',
    name: 'feeding',
    options: [
      { label: 'unable', value: 0 },
      { label: 'needs help cutting / modified diet', value: 5 },
      { label: 'independent', value: 10 },
    ],
  },
  {
    label: 'BATHING',
    name: 'bathing',
    options: [
      { label: 'dependent', value: 0 },
      { label: 'independent (or in shower)', value: 5 },
    ],
  },
  {
    label: 'GROOMING',
    name: 'grooming',
    options: [
      { label: 'needs help with personal care', value: 0 },
      { label: 'independent face/hair/teeth/shaving', value: 5 },
    ],
  },
  {
    label: 'DRESSING',
    name: 'dressing',
    options: [
      { label: 'dependent', value: 0 },
      { label: 'needs help, can do about half unaided', value: 5 },
      { label: 'independent (buttons, zips, laces, etc.)', value: 10 },
    ],
  },
  {
    label: 'BOWELS',
    name: 'bowels',
    options: [
      { label: 'incontinent / needs enemas', value: 0 },
      { label: 'occasional accident', value: 5 },
      { label: 'continent', value: 10 },
    ],
  },
  {
    label: 'BLADDER',
    name: 'bladder',
    options: [
      { label: 'incontinent or catheterized & unable to manage', value: 0 },
      { label: 'occasional accident', value: 5 },
      { label: 'continent', value: 10 },
    ],
  },
  {
    label: 'TOILET USE',
    name: 'toiletUse',
    options: [
      { label: 'dependent', value: 0 },
      { label: 'needs some help', value: 5 },
      { label: 'independent (on/off, dressing, wiping)', value: 10 },
    ],
  },
  {
    label: 'TRANSFERS (BED TO CHAIR AND BACK)',
    name: 'transfers',
    options: [
      { label: 'unable, no sitting balance', value: 0 },
      { label: 'major help (one or two persons, physical)', value: 5 },
      { label: 'minor help (verbal or physical)', value: 10 },
      { label: 'independent', value: 15 },
    ],
  },
  {
    label: 'MOBILITY (ON LEVEL SURFACES)',
    name: 'mobility',
    options: [
      { label: 'immobile or < 50 yards', value: 0 },
      { label: 'wheelchair independent > 50 yards', value: 5 },
      { label: 'walks with help > 50 yards', value: 10 },
      { label: 'independent > 50 yards (aid allowed)', value: 15 },
    ],
  },
  {
    label: 'STAIRS',
    name: 'stairs',
    options: [
      { label: 'unable', value: 0 },
      { label: 'needs help', value: 5 },
      { label: 'independent', value: 10 },
    ],
  },
];
