import * as yup from 'yup';

import type { AdmissionIntakeForm } from '@/interfaces';

export const AdmmissionIntakeFormik = {
  initialValues: (values: Partial<AdmissionIntakeForm>) => {
    return {
      resident_id: values?.resident_id,
      medicare_number: values?.medicare_number,
      medicare_irn: values?.medicare_irn,
      medicare_expiry_date: values?.medicare_expiry_date,
      dva_number: values?.dva_number,
      passport_number: values?.passport_number,
      ethnicity: values?.ethnicity,
      aboriginal_torres_strait_islander:
        values?.aboriginal_torres_strait_islander,
      primary_contact_information: {
        full_name: values?.primary_contact_information?.full_name,
        relation_resident: values?.primary_contact_information?.relationship,
        phone: values?.primary_contact_information?.phone,
        email: values?.primary_contact_information?.email,
        address: values?.primary_contact_information?.address,
        prefferred_contact_method:
          values?.primary_contact_information?.prefferred_contact_method,
      },
      secondary_contact_information: {
        full_name: values?.secondary_contact_information?.full_name,
        relation_resident: values?.secondary_contact_information?.relationship,
        phone: values?.secondary_contact_information?.phone,
        email: values?.secondary_contact_information?.email,
        address: values?.secondary_contact_information?.address,
        prefferred_contact_method:
          values?.secondary_contact_information?.prefferred_contact_method,
      },
      power_of_attorney: {
        has_power_of_attorney:
          values?.power_of_attorney?.has_power_of_attorney || false,
        type_of_power_of_attorney:
          values?.power_of_attorney?.type_of_power_of_attorney,
        full_name_of_holder: values?.power_of_attorney?.name,
        relation_resident: values?.power_of_attorney?.relationship,
        phone: values?.power_of_attorney?.phone,
        email: values?.power_of_attorney?.email,
        address: values?.power_of_attorney?.address,
        notes: values?.power_of_attorney?.notes,
      },
      general_practitioner: {
        gp_full_name: values?.general_practitioner?.full_name,
        gp_clinic_name: values?.general_practitioner?.clinic_name,
        gp_phone: values?.general_practitioner?.phone,
        gp_fax_number: values?.general_practitioner?.fax_number,
        gp_email: values?.general_practitioner?.email,
        gp_address: values?.general_practitioner?.address,
      },
      insurance_details: {
        has_private_health_insurance:
          values?.insurance_details?.has_private_health_insurance || false,
        health_fund_name: values?.insurance_details?.health_fund_name,
        membership_number: values?.insurance_details?.membership_number,
        other_insurance_type: values?.insurance_details?.other_insurance_type,
        policy_start_date: values?.insurance_details?.policy_start_date,
        policy_expiry_date: values?.insurance_details?.policy_expiry_date,
        health_fund_contact_number:
          values?.insurance_details?.health_fund_contact_number,
        notes: values?.insurance_details?.notes,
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
