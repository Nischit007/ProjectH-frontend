export interface SelfAdministrationForm {
  // data for the Self-Medication Preference section.
  prefers_to_self_administer: boolean;
  medications?: {
    name: string;
    dose_frequency_route: string;
    storage_location: string[];
  }[];

  //  the data for the Resident Capability Assessment section.
  understands_purpose: boolean;
  can_open_and_pour: boolean;
  can_read_labels: boolean;
  can_recall_dose: boolean;
  demonstrates_safe_storage: boolean;
  can_identify_expiration_or_missed_dose: boolean;
  knows_when_to_report_side_effects: boolean;
  can_swallow_medication_correctly: boolean;
  //   the data for the Cognitive/Physical Assessment and Support section.
  is_cognitively_able: boolean;
  has_manual_dexterity_and_vision: boolean;
  has_mobility_issues: boolean;
  relevant_diagnoses_present: boolean;
  relevant_diagnoses?: string;
  requires_support: boolean;
  support_required?: string[];

  // the data for the Environmental and Safety Checks section.
  has_environment_checked: boolean;
  meds_stored_safely: boolean;
  no_risk_to_others: boolean;
  is_compliant_with_policy: boolean;
  comments?: string;
  // data for the Consent & Agreement section.
  resident_consent: {
    provided: boolean;
    date_and_time?: Date;
    how_obtained?: string;
  };
  family_guardian_details?: {
    informed: boolean;
    name: string;
    relationship: string;
    date_and_time?: Date;
    how_obtained?: string;
  };
  understand_risks_and_responsibilities: boolean;
  further_education_required?: string;

  //   data for the Clinical Review & Final Decision section.
  assessment_reviewed_in_full: boolean;
  final_decision: string;
  justification: string;
  follow_up_date?: Date;
  reviewer_name: string;
  reviewer_role: string;
}
