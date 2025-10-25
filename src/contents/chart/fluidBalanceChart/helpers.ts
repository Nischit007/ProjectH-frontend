import * as yup from 'yup';

import {
  type ChartGeneric,
  type IFluidBalance,
  type IFluidBalanceRecord,
} from '@/interfaces';

export const FluidBalanceFormik = {
  recordValues: (values?: IFluidBalanceRecord) => {
    return {
      time: values?.time,
      type: values?.type || '',
      amount: values?.amount || 0,
      comment: values?.comment,
    };
  },
  initialValues: (values?: Partial<ChartGeneric<IFluidBalance>>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    date: values?.date || new Date(),
    data: {
      fluid_intake: values?.data?.fluid_intake || [],
      fluid_output: values?.data?.fluid_output || [],
    },
  }),
  validationSchema: yup.object().shape({}),
};

export const getDayNightFluilds = (
  fluids: IFluidBalanceRecord[]
): {
  dayFluid: number;
  nightFluid: number;
} => {
  try {
    const data: {
      dayFluid: IFluidBalanceRecord[];
      nightFluid: IFluidBalanceRecord[];
    } = {
      dayFluid: [],
      nightFluid: [],
    };

    fluids?.forEach((e) => {
      const hour = parseInt(e?.time?.split(':')[0], 10);
      (hour >= 6 && hour < 18 ? data.dayFluid : data.nightFluid).push(e);
    });

    return {
      dayFluid: data?.dayFluid?.reduce((pre, curr) => {
        return pre + curr?.amount;
      }, 0),
      nightFluid: data?.nightFluid?.reduce((pre, curr) => {
        return pre + curr?.amount;
      }, 0),
    };
  } catch (err) {
    console.log(err);
    return {
      dayFluid: 0,
      nightFluid: 0,
    };
  }
};
