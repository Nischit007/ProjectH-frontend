import * as yup from 'yup';
import type { SelfAdministrationForm } from '@/interfaces';

export const SelfAdministrationFormik = {
  medicationValue: (
    values?: NonNullable<SelfAdministrationForm['medications']>[number]
  ) => ({
    name: values?.name,
    dose_frequency_route: values?.dose_frequency_route,
    storage_location: values?.storage_location || [],
  }),
  initialValues: (values: Partial<SelfAdministrationForm>) => {
    return {
      prefers_to_self_administer: values?.prefers_to_self_administer || false,
      medications: values?.medications || [],
      understands_purpose: values?.understands_purpose || false,
      can_open_and_pour: values?.can_open_and_pour || false,
      can_read_labels: values?.can_read_labels || false,
      can_recall_dose: values?.can_recall_dose || false,
      demonstrates_safe_storage: values?.demonstrates_safe_storage || false,
      can_identify_expiration_or_missed_dose:
        values?.can_identify_expiration_or_missed_dose || false,
      knows_when_to_report_side_effects:
        values?.knows_when_to_report_side_effects || false,
      can_swallow_medication_correctly:
        values?.can_swallow_medication_correctly || false,
      is_cognitively_able: values?.is_cognitively_able || false,
      has_manual_dexterity_and_vision:
        values?.has_manual_dexterity_and_vision || false,
      has_mobility_issues: values?.has_mobility_issues || false,
      relevant_diagnoses_present: values?.relevant_diagnoses_present || false,
      relevant_diagnoses: values?.relevant_diagnoses || false,
      requires_support: values?.requires_support || false,
      support_required: values?.support_required || [],
      has_environment_checked: values?.has_environment_checked || false,
      meds_stored_safely: values?.meds_stored_safely,
      no_risk_to_others: values?.no_risk_to_others,
      is_compliant_with_policy: values?.is_compliant_with_policy,
      comments: values?.comments,
      resident_consent: {
        provided: values?.resident_consent?.provided || false,
        date_and_time: values?.resident_consent?.date_and_time,
        how_obtained: values?.resident_consent?.how_obtained,
      },
      family_guardian_details: {
        informed: values?.family_guardian_details?.informed || false,
        name: values?.family_guardian_details?.name,
        relationship: values?.family_guardian_details?.relationship,
        date_and_time: values?.family_guardian_details?.date_and_time,
        how_obtained: values?.family_guardian_details?.how_obtained,
      },
      understand_risks_and_responsibilities:
        values?.understand_risks_and_responsibilities || false,
      further_education_required: values?.further_education_required,
      assessment_reviewed_in_full: values?.assessment_reviewed_in_full,
      final_decision: values?.final_decision,
      justification: values?.justification,
      follow_up_date: values?.follow_up_date,
      reviewer_name: values?.reviewer_name,
      reviewer_role: values?.reviewer_role,
    };
  },
  validationSchema: yup.object().shape({}),
};

export const allOptions = {
  finalDecisions: [
    'Approved for full self-administration',
    'Approved with supervision',
    'Not approved – medication to be administered by staff',
  ],
  supportRequired: [
    'Verbal reminders',
    'Physical assistance',
    'Blister packing',
    'Nurse verification before administration',
    'Education on safe storage',
  ],
  roles: ['GP', 'Facility Manager', 'RN'],
  storageLocations: [
    'Bedside drawer',
    'Locked bedside drawer',
    'Resident’s personal cabinet',
    "Locked cabinet in resident's room",
    'Medication trolley',
    'Facility medication room',
    'Staff-controlled secure area',
    'Refrigerator (medication-specific)',
    'Blister pack in resident’s possession',
    'Wall-mounted storage unit',
    'Carried on person (e.g., insulin pen, GTN spray)',
  ],
};
