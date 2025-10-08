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
      type: values?.data?.type || 'restriction',
      amount: values?.data?.amount,
      fluid_intake_record: values?.data?.fluid_intake_record || [],
    },
  }),
  validationSchema: yup.object().shape({}),
};
