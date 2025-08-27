import type { IResident } from "../resident.interface";

export interface AdmissionIntakeForm {
    resident_information: {
         resident: Partial<IResident>;
         medicare_number: string;
         medicare_inr: string;
         medicare_expiry_date: string;
         dva_number: string;
         password_number: string;
         ethnicity: string;
         aboriginal_torres_strait_islander: string;
      }
  
    primary_contact_information: {
      full_name: string;
      relation_resident: string;
      phone: string;
      email: string;
      address: string;
      prefferred_contact_method: string;
    };
  
    secondary_contact_information: {
      full_name: string;
      relation_resident: string;
      phone: string;
      email: string;
      address: string;
      prefferred_contact_method: string;
    };
  
    power_of_attorney: {
      has_power_of_attorney: boolean;
      type_of_power_of_attorney?: string;
      full_name_of_holder?: string;
      relation_resident: string;
      phone: string;
      email: string;
      address: string;
      notes: string;
    }
    general_practitioner: {
      gp_full_name: string;
      gp_clinic_name: string;
      gp_phone: string;
      gp_fax_number: string;
      gp_email: string;
      gp_address: string;
    }
   insurance_details:{
    has_private_health_insurance?: boolean;
    health_fund_name: string;
    membership_number: string;
    other_insurance_type: string;
    policy_start_date: string;
    policy_expiry_date: string;
    health_fund_contact_number: string;
    notes: string;
   }
  }
  
