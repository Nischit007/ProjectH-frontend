import * as yup from 'yup';

import {
  EmploymentType,
  Source,
  UserVisibility,
  type IUser,
} from '@/interfaces';

export const UserFormik = {
  certificationValues: (
    values?: NonNullable<IUser['certification_summary']>[number]
  ) => {
    return {
      certification: values?.certification,
      status: values?.status,
      issue_date: values?.issue_date,
      expiry_date: values?.expiry_date,
      issued_by: values?.issued_by,
    };
  },

  initialValues: (values?: Partial<IUser>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    full_name: values?.full_name,
    email: values?.email,
    description: values?.description,
    employment_type: values?.employment_type || EmploymentType.CASUAL,
    source: values?.source || Source.COMMUNITY_PROGRAM,
    visibility: values?.visibility || UserVisibility.PRIVATE,
    user_name: values?.user_name,
    phone: values?.phone,
    assigned_manager: values?.assigned_manager,
    designation: values?.designation,
    organization: values?.organization,
    address: values?.address,
    language: values?.language,
    certification_summary: values?.certification_summary || [],
  }),
  validationSchema: yup.object().shape({
    full_name: yup.string().required(' '),
    email: yup.string().required(' '),
    description: yup.string().required(' '),
    employment_type: yup.string().required(' '),
    source: yup.string().required(' '),
    visibility: yup.string().required(' '),
    user_name: yup.string().required(' '),
    phone: yup.string().required(' '),
    assigned_manager: yup.string().required(' '),
    designation: yup.string().required(' '),
    organization: yup.string().required(' '),
    address: yup.string().required(' '),
    language: yup.string().required(' '),
  }),
};
