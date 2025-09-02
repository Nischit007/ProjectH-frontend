import * as yup from 'yup';

import {
  UserEmploymentType,
  UserSource,
  UserVisibility,
  type IUser,
} from '@/interfaces';

export const UserFormik = {
  certificationValues: (
    values?: NonNullable<IUser['certificationSummary']>[number]
  ) => {
    return {
      certification: values?.certification,
      status: values?.status,
      issueDate: values?.issueDate,
      expiryDate: values?.expiryDate,
      issuedBy: values?.issuedBy,
    };
  },

  initialValues: (values?: Partial<IUser>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    fullName: values?.fullName,
    email: values?.email,
    profilePhoto: values?.profilePhoto,
    coverPhoto: values?.coverPhoto,
    description: values?.description,
    employmentType: values?.employmentType || UserEmploymentType.CASUAL,
    source: values?.source || UserSource.COMMUNITY_PROGRAM,
    visibility: values?.visibility || UserVisibility.PRIVATE,
    username: values?.username,
    phoneNumber: values?.phoneNumber,
    assignedManagerId: values?.assignedManagerId,
    designations: values?.designations || [],
    organization: values?.organization,
    fullAddress: values?.fullAddress,
    language: values?.language,
    certificationSummary: values?.certificationSummary || [],
  }),
  validationSchema: yup.object().shape({
    fullName: yup.string().required(' '),
    email: yup.string().required(' '),
    description: yup.string().required(' '),
    employmentType: yup.string().required(' '),
    source: yup.string().required(' '),
    visibility: yup.string().required(' '),
    username: yup.string().required(' '),
    phoneNumber: yup.string().required(' '),
    organization: yup.string().required(' '),
    fullAddress: yup.string().required(' '),
    language: yup.string().required(' '),
  }),
};
