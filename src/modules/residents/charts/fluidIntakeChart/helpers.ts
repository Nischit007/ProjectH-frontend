import * as yup from 'yup';

import type { ChartGeneric, IFluidIntake } from '@/interfaces';

export const FluidIntakeFormik = {
  intakeValues: (
    values?: NonNullable<IFluidIntake['fluid_intake_record']>[number]
  ) => {
    return {
      time: values?.time,
      fluid_type: values?.fluid_type || [],
      amount: values?.amount || 0,
    };
  },

  initialValues: (values?: Partial<ChartGeneric<IFluidIntake>>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    date: values?.date || new Date(),
    data: {
      fluid_restriction: values?.data?.fluid_restriction,
      target: values?.data?.target,
      status: values?.data?.status,
      fluid_intake_record: values?.data?.fluid_intake_record || [],
    },
  }),
  validationSchema: yup.object().shape({}),
};
