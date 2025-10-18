import * as yup from 'yup';

import { type ChartGeneric, type IFoodFluid } from '@/interfaces';

export const FoodFluidFormik = {
  fieldValues: (values?: NonNullable<IFoodFluid['breakfast']>[number]) => {
    return {
      item: values?.item,
      amount: values?.amount || 0,
      comment: values?.comment,
    };
  },
  initialValues: (values?: Partial<ChartGeneric<IFoodFluid>>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    date: values?.date || new Date(),
    data: {
      breakfast: values?.data?.breakfast || [],
      morning_tea: values?.data?.morning_tea || [],
      lunch: values?.data?.lunch || [],
      afternoon_tea: values?.data?.afternoon_tea || [],
      dinner: values?.data?.dinner || [],
      supper: values?.data?.supper || [],
    },
  }),
  validationSchema: yup.object().shape({}),
};
export const BreakfastItems = [
  'Cereal',
  'Milk',
  'Yoghurt',
  'Hot Breakfast',
  'Bread',
  'Fruit',
  'Juice',
  'Supplement',
];

export const TeaItems = ['Snack', 'Juice Tea Coffee', 'Supplement'];

export const LunchDinnerItems = [
  'Soup',
  'Meat',
  'Potato Rice',
  'Vegies Salad',
  'Bread',
  'Fruit',
  'Dessert',
  'Juice',
  'Supplement',
  'Sandwitch',
];
