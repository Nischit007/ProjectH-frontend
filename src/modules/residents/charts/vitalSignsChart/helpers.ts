import * as yup from 'yup';
import {
  ConsciousState,
  OxygenTherapy,
  type IVitalSign,
 
} from '@/interfaces';


export const VitalSignsFormik = {
  initialValues: (value?: IVitalSign) => ({
    id: value?.id,
    date: value?.date || new Date(),
    temperature: value?.temperature,
    heart_rate: value?.heart_rate,
    respiratory_rate: value?.respiratory_rate,
    systolic: value?.blood_pressure?.systolic,
    diastolic: value?.blood_pressure?.diastolic,
    o2_saturation: value?.o2_saturation,
    oxygen_therapy: value?.oxygen_therapy || OxygenTherapy.RA,  
    o2_flow_rate: value?.o2_flow_rate,
    weight: value?.weight,
    bgl: value?.bgl,
    conscious_state:value?.conscious_state || ConsciousState.ALERT,
    notes:value?.notes,
  }),

  validationSchema: yup.object().shape({
    date: yup.string().required(' '),
  }),
};


