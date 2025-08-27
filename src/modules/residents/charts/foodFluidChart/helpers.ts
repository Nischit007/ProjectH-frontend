import * as yup from 'yup';

import { type IFoodFluid } from '@/interfaces';

export const FoodFluidFormik = {
  breakfastValues: (
    values?: NonNullable<IFoodFluid['breakfast']>[number]
  ) => {
    return {
      food_item: values?.food_item,
      amount: values?.amount || 0,
      comment: values?.comment,
    };
  },
  morningValues: (
    values?: NonNullable<IFoodFluid['morning_tea']>[number]
  ) => {
    return {
        food_item: values?.food_item,
        amount: values?.amount || 0,
        comment: values?.comment,
    };
  },

  lunchValues: (
    values?: NonNullable<IFoodFluid['lunch']>[number]
  ) => {
    return {
        food_item: values?.food_item,
        amount: values?.amount || 0,
        comment: values?.comment,
    };
  },

  afternoonValues: (
    values?: NonNullable<IFoodFluid['afternoon_tea']>[number]
  ) => {
    return {
        food_item: values?.food_item,
        amount: values?.amount || 0,
        comment: values?.comment,
    };
  }, 

dinnerValues: (
    values?: NonNullable<IFoodFluid['dinner']>[number]
  ) => {
    return {
        food_item: values?.food_item,
        amount: values?.amount || 0,
        comment: values?.comment,
    };
  },

  supperValues: (
    values?: NonNullable<IFoodFluid['supper']>[number]
  ) => {
    return {
        food_item: values?.food_item,
        amount: values?.amount || 0,
        comment: values?.comment,
    };
  },

  initialValues: (values?: Partial<IFoodFluid>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    date: values?.date,
    breakfast: values?.breakfast || [],
    morning_tea: values?.morning_tea || [],
    lunch: values?.lunch || [],
    afternoon_tea: values?.afternoon_tea || [],
    dinner: values?.dinner || [],
    supper: values?.supper || [],
  }),
  validationSchema: yup.object().shape({}),
};
