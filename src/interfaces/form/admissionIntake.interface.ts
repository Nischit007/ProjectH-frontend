interface ContactInformation {
  full_name: string;
  relationship: string;
  phone: string;
  email: string;
  address: string;
  prefferred_contact_method: string;
}

export interface AdmissionIntakeForm {
  resident_id: string;

  medicare_number: string;
  medicare_irn: string;
  medicare_expiry_date: Date;
  dva_number: string;
  passport_number: string;
  nationality: string;
  ethnicity: string;
  aboriginal_torres_strait_islander: string;

  primary_contact_information: ContactInformation;
  secondary_contact_information: ContactInformation;

  power_of_attorney: {
    has_power_of_attorney: boolean;
    type_of_power_of_attorney?: string;
    name?: string;
    relationship: string;
    phone: string;
    email: string;
    address: string;
    notes: string;
  };

  general_practitioner: {
    full_name: string;
    clinic_name: string;
    phone: string;
    fax_number: string;
    email: string;
    address: string;
  };

  insurance_details: {
    has_private_health_insurance?: boolean;
    health_fund_name: string;
    membership_number: string;
    other_insurance_type: string;
    policy_start_date: Date;
    policy_expiry_date: Date;
    health_fund_contact_number: string;
    notes: string;
  };
}
