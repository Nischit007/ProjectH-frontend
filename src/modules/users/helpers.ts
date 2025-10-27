import * as yup from 'yup';

import {
  Colors,
  UserEmploymentType,
  UserSource,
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
    profile_photo: values?.profile_photo,
    cover_photo: values?.cover_photo,
    description: values?.description,
    employment_type: values?.employment_type || UserEmploymentType.CASUAL,
    source: values?.source || UserSource.COMMUNITY_PROGRAM,
    visibility: values?.visibility || UserVisibility.PRIVATE,
    username: values?.username,
    contact: values?.contact,
    assigned_manager_id: values?.assigned_manager_id,
    designation: values?.designation,
    organisation: values?.organisation,
    type: 'ADMIN',
    full_address: values?.full_address,
    languages: values?.languages || [],
    certification_summary: values?.certification_summary || [],
  }),
  validationSchema: yup.object().shape({
    full_name: yup.string().required(' '),
    email: yup.string().required(' '),
    designation: yup.string().required(' '),
    source: yup.string().required(' '),
    visibility: yup.string().required(' '),
    username: yup.string().required(' '),
  }),
};

export const Options = {
  employmentType: [
    {
      label: 'Full Time',
      value: UserEmploymentType.FULL_TIME,
      color: Colors.RED,
    },
    {
      label: 'Part Time',
      value: UserEmploymentType.PART_TIME,
      color: Colors.BLUE,
    },
    {
      label: 'Contracted',
      value: UserEmploymentType.CONTRACTED,
      color: Colors.EMERALD,
    },
    {
      label: 'Casual',
      value: UserEmploymentType.CASUAL,
      color: Colors.AMBER,
    },
  ],
  source: [
    {
      label: 'Community Program',
      value: UserSource.COMMUNITY_PROGRAM,
    },
    {
      label: 'External Organisation',
      value: UserSource.EXTERNAL_ORGANISATION,
    },
    {
      label: 'Government Program',
      value: UserSource.GOVERNMENT_PROGRAM,
    },
    {
      label: 'Internal Transfer',
      value: UserSource.INTERNAL_TRANSFER,
    },
    {
      label: 'Same Organisation',
      value: UserSource.SAME_ORGANISATION,
    },

    {
      label: 'Temporary Staff',
      value: UserSource.TEMPORARY_STAFF,
    },
    {
      label: 'University Placement',
      value: UserSource.UNIVERSITY_PLACEMANT,
    },
  ],
  visibility: [
    {
      label: 'Private',
      value: UserVisibility.PRIVATE,
    },
    {
      label: 'Public',
      value: UserVisibility.PUBLIC,
    },
  ],
  language: [
    {
      label: 'Nepali',
      value: 'Nepali',
    },
    {
      label: 'English',
      value: 'English',
    },
    {
      label: 'Hindi',
      value: 'Hindi',
    },
  ],
};
