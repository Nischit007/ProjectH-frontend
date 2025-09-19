import type { SelfAdministrationForm } from "@/interfaces";

export const selfAdministrationForm: SelfAdministrationForm = {

    prefers_to_self_administer: true,
    medications: [
      {
        name: "Metformin",
        dose_frequency_route: "500mg orally, twice daily",
        storage_location: ["Bedside drawer", "Medication box"],
      },
      {
        name: "Lisinopril",
        dose_frequency_route: "10mg orally, once daily",
        storage_location: ["Bathroom cabinet"],
      },
    ],
  
    // Resident Capability Assessment
    understands_purpose: true,
    can_open_and_pour: true,
    can_read_labels: true,
    can_recall_dose: true,
    demonstrates_safe_storage: true,
    can_identify_expiration_or_missed_dose: true,
    knows_when_to_report_side_effects: true,
    can_swallow_medication_correctly: true,
  
    // Cognitive/Physical Assessment and Support
    is_cognitively_able: true,
    has_manual_dexterity_and_vision: true,
    has_mobility_issues: false,
    relevant_diagnoses_present: true,
    relevant_diagnoses: "Type 2 Diabetes, Hypertension",
    requires_support: true,
    support_required: ["Reminder calls", "Occasional supervision"],
  
    // Environmental and Safety Checks
    has_environment_checked: true,
    meds_stored_safely: true,
    no_risk_to_others: true,
    is_compliant_with_policy: true,
    comments: "Resident demonstrates strong understanding of self-medication process.",
  
    // Consent & Agreement
    resident_consent: {
      provided: true,
      date_and_time: new Date("2025-08-01T10:30:00"),
      how_obtained: "Written consent form",
    },
    family_guardian_details: {
      informed: true,
      name: "John Smith",
      relationship: "Son",
      date_and_time: new Date("2025-08-01T11:00:00"),
      how_obtained: "Phone call and follow-up email",
    },
    understand_risks_and_responsibilities: true,
    further_education_required: "Review safe storage practices in 1 month",
  
    // Clinical Review & Final Decision
    assessment_reviewed_in_full: true,
    final_decision: "Approved for partial self-administration",
    justification: "Resident is capable but requires occasional reminders.",
    follow_up_date: new Date("2025-11-01"),
    reviewer_name: "Dr. Alice Johnson",
    reviewer_role: "Clinical Pharmacist",
  };
  