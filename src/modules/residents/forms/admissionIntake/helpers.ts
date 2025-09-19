import * as yup from 'yup';

import type { AdmissionIntakeForm, Form } from '@/interfaces';

export const AdmmissionIntakeFormik = {
  initialValues: (values?: Form<AdmissionIntakeForm>) => {
    return {
      date: values?.date || new Date(),
      data: {
        nationality: values?.data?.nationality,
        medicare_number: values?.data?.medicare_number,
        medicare_irn: values?.data?.medicare_irn,
        medicare_expiry_date: values?.data?.medicare_expiry_date,
        dva_number: values?.data?.dva_number,
        passport_number: values?.data?.passport_number,
        ethnicity: values?.data?.ethnicity,
        aboriginal_torres_strait_islander:
          values?.data?.aboriginal_torres_strait_islander,
        primary_contact_information: {
          full_name: values?.data?.primary_contact_information?.full_name,
          relationship: values?.data?.primary_contact_information?.relationship,
          phone: values?.data?.primary_contact_information?.phone,
          email: values?.data?.primary_contact_information?.email,
          address: values?.data?.primary_contact_information?.address,
          preferred_contact_method:
            values?.data?.primary_contact_information?.preferred_contact_method,
        },
        secondary_contact_information: {
          full_name: values?.data?.secondary_contact_information?.full_name,
          relationship:
            values?.data?.secondary_contact_information?.relationship,
          phone: values?.data?.secondary_contact_information?.phone,
          email: values?.data?.secondary_contact_information?.email,
          address: values?.data?.secondary_contact_information?.address,
          preferred_contact_method:
            values?.data?.secondary_contact_information
              ?.preferred_contact_method,
        },
        power_of_attorney: {
          has_power_of_attorney:
            values?.data?.power_of_attorney?.has_power_of_attorney || false,
          type_of_power_of_attorney:
            values?.data?.power_of_attorney?.type_of_power_of_attorney,
          full_name_of_holder: values?.data?.power_of_attorney?.name,
          relationship: values?.data?.power_of_attorney?.relationship,
          phone: values?.data?.power_of_attorney?.phone,
          email: values?.data?.power_of_attorney?.email,
          address: values?.data?.power_of_attorney?.address,
          notes: values?.data?.power_of_attorney?.notes,
        },
        general_practitioner: {
          full_name: values?.data?.general_practitioner?.full_name,
          clinic_name: values?.data?.general_practitioner?.clinic_name,
          phone: values?.data?.general_practitioner?.phone,
          fax_number: values?.data?.general_practitioner?.fax_number,
          email: values?.data?.general_practitioner?.email,
          address: values?.data?.general_practitioner?.address,
        },
        insurance_details: {
          has_private_health_insurance:
            values?.data?.insurance_details?.has_private_health_insurance ||
            false,
          health_fund_name: values?.data?.insurance_details?.health_fund_name,
          membership_number: values?.data?.insurance_details?.membership_number,
          other_insurance_type:
            values?.data?.insurance_details?.other_insurance_type,
          policy_start_date: values?.data?.insurance_details?.policy_start_date,
          policy_expiry_date:
            values?.data?.insurance_details?.policy_expiry_date,
          health_fund_contact_number:
            values?.data?.insurance_details?.health_fund_contact_number,
          notes: values?.data?.insurance_details?.notes,
        },
      },
    };
  },
  validationSchema: yup.object().shape({}),
};

export const RelationShipResident = ['Son', 'Daughter', 'Friend', 'Guardian'];

export const AboriginalTorres = [
  'Aboriginal',
  'Torres Strait',
  'Islander',
  'Aboriginal and Torres Strait',
  'Neither',
  'Prefer not to say',
];

export const PrefferredContactMethod = ['Phone', 'Email', 'SMS'];

export const PowerOfAttorneyType = ['Medical', 'Financial', 'Both'];
