import * as yup from 'yup';
import {
  ConsciousState,
  OxygenTherapy,
  type ChartGeneric,
  type IVitalSign,
} from '@/interfaces';

export const VitalSignsFormik = {
  initialValues: (value?: Partial<ChartGeneric<IVitalSign>>) => ({
    id: value?.id,
    date: value?.date || new Date(),
    data: {
      temperature: value?.data?.temperature,
      heart_rate: value?.data?.heart_rate,
      blood_pressure: {
        systolic: value?.data?.blood_pressure?.systolic,
        diastolic: value?.data?.blood_pressure?.diastolic,
      },
      respiratory_rate: value?.data?.respiratory_rate,
      systolic: value?.data?.blood_pressure?.systolic,
      diastolic: value?.data?.blood_pressure?.diastolic,
      o2_saturation: value?.data?.o2_saturation,
      oxygen_therapy: value?.data?.oxygen_therapy || OxygenTherapy.RA,
      o2_flow_rate: value?.data?.o2_flow_rate,
      weight: value?.data?.weight,
      bgl: value?.data?.bgl,
      conscious_state: value?.data?.conscious_state || ConsciousState.ALERT,
      notes: value?.data?.notes,
    },
  }),

  validationSchema: yup.object().shape({
    date: yup.string().required(' '),
  }),
};
