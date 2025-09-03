import * as yup from 'yup';

import {
  Colors,
  ResidentGender,
  ResidentGroupEnum,
  ResidentLevel,
  ResidentStatusEnum,
  type IResident,
} from '@/interfaces';

export const ResidentFormik = {
  initialValues: (values?: Partial<IResident>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    title: values?.title,
    first_name: values?.first_name,
    middle_name: values?.middle_name,
    last_name: values?.last_name,
    phone: values?.phone,
    address: values?.address,
    languages: values?.languages || [],
    photo: values?.photo,
    level: values?.level || ResidentLevel.FLOOR_1,
    room: values?.room,
    gender: values?.gender || ResidentGender.MALE,
    admission_date: values?.admission_date,
    birth_date: values?.birth_date,
    groups: values?.groups || [],
    status: values?.status || ResidentStatusEnum.ACTIVE,
  }),
  validationSchema: yup.object().shape({
    title: yup.string().required(' '),
    first_name: yup.string().required(' '),
    middle_name: yup.string().required(' '),
    last_name: yup.string().required(' '),
  }),
};

export const GenderOptions = [
  {
    label: 'Male',
    value: ResidentGender.MALE,
  },
  {
    label: 'Female',
    value: ResidentGender.FEMALE,
  },
  {
    label: 'Non-Binary',
    value: ResidentGender.NON_BINARY,
  },
  {
    label: 'Transgender Male',
    value: ResidentGender.TRANSGENDER_MALE,
  },
  {
    label: 'Transgender Female',
    value: ResidentGender.TRANSGENDER_FEMALE,
  },
  {
    label: 'Genderqueer',
    value: ResidentGender.GENDERQUEER,
  },
  {
    label: 'Agender',
    value: ResidentGender.AGENDER,
  },
  {
    label: 'Intersex',
    value: ResidentGender.AGENDER,
  },
  {
    label: 'Two Spirit',
    value: ResidentGender.AGENDER,
  },
  {
    label: 'Prefer Not To Say',
    value: ResidentGender.AGENDER,
  },
];

export const ResidentGroupOptions = [
  {
    label: 'Respite',
    value: ResidentGroupEnum.RESPITE,
    color: Colors.PURPLE,
  },
  {
    label: 'Permanent',
    value: ResidentGroupEnum.PERMANENT,
    color: Colors.ORANGE,
  },
  {
    label: 'Transitional',
    value: ResidentGroupEnum.TRANSITIONAL,
    color: Colors.GREEN,
  },
  {
    label: 'Palliative',
    value: ResidentGroupEnum.PALLIATIVE,
    color: Colors.PINK,
  },
  {
    label: 'Dementia Specific',
    value: ResidentGroupEnum.DEMENTIA_SPECIFIC,
    color: Colors.YELLOW,
  },
];
