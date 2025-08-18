import * as yup from 'yup';

import {
    ResidentGender,
    ResidentGroupEnum,
    ResidentLevel, 
    ResidentStatusEnum,
  type IResident,
} from '@/interfaces';

export const ResidentFormik = {
  initialValues: (values?: Partial<IResident>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    full_name: values?.full_name,
    email: values?.email,
    phone: values?.phone,
    address: values?.address,
    languages: values?.languages,
    photo:values?.photo,
    level: values?.level || ResidentLevel.FLOOR_1,
    room:values?.room,
    gender:values?.gender || ResidentGender.MALE,
    admission_date:values?.admission_date,
    birth_date:values?.birth_date,
    group: values?.group || ResidentGroupEnum.PERMANENT,
    status:values?.status || ResidentStatusEnum.ACTIVE



  }),
  validationSchema: yup.object().shape({
    full_name: yup.string().required(' '),
    email: yup.string().required(' '),
    phone: yup.string().required(' '),
    address: yup.string().required(' '),
    languages: yup.string().required(' '),
    photo : yup.string().required(' '),
    level: yup.string().required(' '),
    room: yup.string().required(' '),
    gender: yup.string().required(' '),
    language: yup.string().required(' '),
    admission_date: yup.string().required(' '),
    birth_date: yup.string().required(' '),
    group: yup.string().required(' '),
    status: yup.string().required(' '),
  }),
};
