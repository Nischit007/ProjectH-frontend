import * as yup from 'yup';

import { type IFluidBalance } from '@/interfaces';

export const FluidBalanceFormik = {
  intakeValues: (
    values?: NonNullable<IFluidBalance['fluid_intake']>[number]
  ) => {
    return {
      time: values?.time,
      type: values?.type || [],
      amount: values?.amount || 0,
      comment: values?.comment,
    };
  },
  outputValues: (
    values?: NonNullable<IFluidBalance['fluid_output']>[number]
  ) => {
    return {
      time: values?.time,
      type: values?.type || [],
      amount: values?.amount || 0,
      comment: values?.comment,
    };
  },

  initialValues: (values?: Partial<IFluidBalance>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    date: values?.date,
    fluid_intake: values?.fluid_intake || [],
    fluid_output: values?.fluid_output || [],
  }),
  validationSchema: yup.object().shape({}),
};
