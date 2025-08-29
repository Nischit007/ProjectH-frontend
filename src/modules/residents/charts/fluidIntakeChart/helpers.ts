import * as yup from 'yup';

import type { IFluidIntake } from '@/interfaces';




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

  initialValues: (values?: Partial<IFluidIntake>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    date: values?.date,
    fluid_restriction: values?.fluid_restriction,
    target: values?.target,
    status: values?.status,
    fluid_intake_record: values?.fluid_intake_record || [],
  }),
  validationSchema: yup.object().shape({}),
};