import * as yup from 'yup';
import {
  IncidentType,
  IncidentSeverityLevel,
  SIRSPriority,
  type Incident,
  type ISelectOption,
} from '@/interfaces';
import { IncidentSeverityLevelLabel } from '@/utils';

export const IncidentFormik = {
  initialValues: (values?: Partial<Incident>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    date: values?.date || new Date(),

    // Related entities
    resident_id: values?.resident?.id,
    reported_by: values?.reported_by?.id,
    supervisor_name: values?.supervisor_name,
    // Witness related
    witness: values?.witness ?? false,
    witness_name: values?.witness_name,

    // Incident details
    location_description: values?.location_description,
    severity_level: values?.severity_level || IncidentSeverityLevel.MILD,
    incident_type: values?.incident_type || IncidentType.FALL,
    type_classification: values?.type_classification,
    description: values?.description,
    environmental_conditions: values?.environmental_conditions || [],

    // Pre-incident condition
    had_pre_incident_condition_change:
      values?.had_pre_incident_condition_change ?? false,
    pre_incident_condition_change_details:
      values?.pre_incident_condition_change_details,

    // SIRS section
    sirs_applicable: values?.sirs_applicable ?? false,
    sirs_category: values?.sirs_category,
    sirs_priority_level: values?.sirs_priority_level || SIRSPriority.PRIORITY_1,
    sirs_reported_to_commission: values?.sirs_reported_to_commission ?? false,
    sirs_reported_to_commission_at: values?.sirs_reported_to_commission_at,

    // Medical attention
    medical_attention_administered:
      values?.medical_attention_administered ?? false,
    medical_attention_types_provided:
      values?.medical_attention_types_provided || [],
    medical_attention_description: values?.medical_attention_description,

    // Corrective actions
    corrective_actions_required: values?.corrective_actions_required ?? false,
    corrective_actions_added: values?.corrective_actions_added ?? false,
    corrective_actions_description: values?.corrective_actions_description,

    // Manager notification
    manager_informed: values?.manager_informed ?? false,
    manager_informed_at: values?.manager_informed_at || null,
    manager_name: values?.manager_name,

    // Root cause analysis
    contributing_factors: values?.contributing_factors || [],
    root_cause_identified: values?.root_cause_identified ?? false,
    root_cause_description: values?.root_cause_description,
    root_cause_eliminated: values?.root_cause_eliminated ?? false,
    root_cause_elimination_method: values?.root_cause_elimination_method,

    // Files
    files: values?.files || [],

    // Sign-off & follow-up
    follow_up_required: values?.follow_up_required ?? false,
    follow_up_responsible_person: values?.follow_up_responsible_person,
    investigator_name: values?.investigator_name,
  }),
  validationSchema: yup.object().shape({}),
};

export const IncidentLocations = [
  'Resident’s Room',
  'Bathroom / Ensuite',
  'Dining Room',
  'Lounge / Common Area',
  'Hallway / Corridor',
  'Garden / Outdoor Area',
  'Activity Room',
  'Therapy Room',
  'Medication Room',
  'Nurse’s Station',
  'Reception Area',
  'Laundry Room',
  'Lift / Stairwell',
  'Parking Area / Driveway',
  'Visitor Waiting Area',
];

export const MedicalAttentions = [
  'First Aid Provided On-Site',
  'Nurse Assessment / Clinical Review',
  'Doctor Consulted / GP Notified',
  'Transfer to Hospital / Emergency Department',
  'Ambulance Called',
  'Medical Attention Declined by Resident / Family',
  'Medication Administered (e.g., pain relief, wound care)',
  'Monitoring / Ongoing Observation Initiated',
  'Telehealth Consultation Conducted',
  'Referral to Allied Health (e.g., physio, OT)',
  'Pathology or Imaging Requested',
  'Post-Incident Review Scheduled',
];

export const PreIncidentConditionChangeOptions = [
  'Sudden onset of confusion or disorientation',
  'Unsteady gait or reduced mobility',
  'Recent infection (e.g., UTI, respiratory)',
  'Signs of dehydration (e.g., dry mouth, low intake)',
  'Fatigue, drowsiness, or decreased alertness',
  'Change in appetite or fluid intake',
  'New or changed medication regimen',
  'Pain or discomfort expressed or observed',
  'Agitation, restlessness, or mood changes',
  'Withdrawal or reduced engagement',
  'Bowel or urinary pattern changes',
  'History of recent falls or near misses',
  'Vital sign abnormalities (e.g., blood pressure, temperature)',
];

export const ContributingFactorsOptions = [
  'Cognitive impairment or confusion',
  'Reduced mobility or unsteady gait',
  'Medication effects',
  'Fatigue or illness',
  'Environmental hazards (e.g., wet floor, poor lighting)',
  'Inadequate supervision',
  'Missed or delayed care',
  'Equipment issues or unavailability',
  'Behavioural changes',
  'Communication or documentation error',
  'Risk taking behaviour.',
];

export const IncidentTypeClassification = {
  [IncidentType.FALL]: [
    'Witnessed fall (no injury)',
    'Witnessed fall (with injury)',
    'Unwitnessed fall (no injury)',
    'Unwitnessed fall (with injury)',
  ],
  [IncidentType.SKIN_WOUND]: [
    'Skin tear',
    'Bruising',
    'Incontinence associated dermatitis',
    'Pressure injury – Stage 1 (non-blanchable erythema)',
    'Pressure injury – Stage 2 (partial thickness skin loss)',
    'Pressure injury – Stage 3 (full thickness skin loss)',
    'Pressure injury – Stage 4 (full thickness tissue loss)',
    'Suspected deep tissue injury',
    'Unstageable pressure injury',
  ],
  [IncidentType.MEDICATION]: [
    'Medication error – wrong medication',
    'Medication error – wrong dose',
    'Medication error – missed dose',
    'Adverse drug reaction',
    'PRN misuse or overdose',
  ],
  [IncidentType.BEHAVIOURAL_PSYCHOLOGICAL]: [
    'Aggression or physical assault',
    'Verbal abuse or threatening behaviour',
    'Self-harm attempt or ideation',
    'Sexual misconduct or inappropriate sexual behaviour',
    'Wandering / exit-seeking behaviour',
    'Behavioural escalation requiring intervention',
  ],
  [IncidentType.ENVIRONMENTAL_FACILITY]: [
    'Near miss slip/trip',
    'Equipment malfunction (e.g., hoist failure)',
    'Fire, smoke, or power outage event',
    'Unsafe  exposure',
    'Water leak or environmental hazard',
  ],
  [IncidentType.FINANCIAL_ADMINISTRATIVE]: [
    'Theft or missing belongings',
    'Financial coercion or fraud',
    'Breach of privacy / confidentiality',
    'Documentation or identification error',
  ],
};

export const SIRSCategory = [
  'Unreasonable Use of Force',
  'Unlawful Sexual Contact or Inappropriate Sexual Conduct',
  'Neglect',
  'Psychological or Emotional Abuse',
  'Unexpected Death',
  'Stealing or Financial Coercion by a Staff Member',
  'Inappropriate Use of Physical or Chemical Restraint',
  'Unexplained Absence from the Service',
];

export const IncidentEnvironmentOptions: ISelectOption[] = [
  {
    label: 'Physical Environment',
    options: [
      { label: 'Wet or slippery floor', value: 'Wet or slippery floor' },
      { label: 'Uneven surfaces or rugs', value: 'Uneven surfaces or rugs' },
      {
        label: 'Cluttered walkways / poor housekeeping',
        value: 'Cluttered walkways / poor housekeeping',
      },
      {
        label: 'Poor lighting (e.g., dim hallway, blown bulb)',
        value: 'Poor lighting (e.g., dim hallway, blown bulb)',
      },
      {
        label: 'Obstructed pathways (e.g., furniture, equipment)',
        value: 'Obstructed pathways (e.g., furniture, equipment)',
      },
      {
        label: 'Inappropriate footwear or mobility aids',
        value: 'Inappropriate footwear or mobility aids',
      },
      {
        label: 'Damaged flooring or furniture',
        value: 'Damaged flooring or furniture',
      },
      {
        label:
          'Broken or malfunctioning equipment (e.g., beds, hoists, wheelchairs)',
        value:
          'Broken or malfunctioning equipment (e.g., beds, hoists, wheelchairs)',
      },
      {
        label: 'Inaccessible call bell or assistive device',
        value: 'Inaccessible call bell or assistive device',
      },
      {
        label: 'Unsecured cords or tubing',
        value: 'Unsecured cords or tubing',
      },
    ],
  },
  {
    label: 'Environmental Hazards',
    options: [
      { label: 'Spilled liquids or food', value: 'Spilled liquids or food' },
      {
        label: 'Hazardous cleaning chemicals left unattended',
        value: 'Hazardous cleaning chemicals left unattended',
      },
      { label: 'Smoke or fire hazard', value: 'Smoke or fire hazard' },
      {
        label: 'Loose handrails or grab bars',
        value: 'Loose handrails or grab bars',
      },
      {
        label: 'Wet weather entryways (slippery due to rain)',
        value: 'Wet weather entryways (slippery due to rain)',
      },
      {
        label: 'Overheating or underheating of rooms',
        value: 'Overheating or underheating of rooms',
      },
      {
        label:
          'Loud or overstimulating environment (may impact dementia residents)',
        value:
          'Loud or overstimulating environment (may impact dementia residents)',
      },
    ],
  },
  {
    label: 'Temperature & Air Quality',
    options: [
      {
        label: 'Excessive heat or cold in resident room',
        value: 'Excessive heat or cold in resident room',
      },
      {
        label: 'Poor ventilation or air circulation',
        value: 'Poor ventilation or air circulation',
      },
      {
        label: 'Strong odours or chemical smells',
        value: 'Strong odours or chemical smells',
      },
      {
        label: 'Airborne irritants (e.g., dust, aerosol sprays)',
        value: 'Airborne irritants (e.g., dust, aerosol sprays)',
      },
    ],
  },
  {
    label: 'Design & Layout Issues',
    options: [
      {
        label: 'Long distance between bed and toilet',
        value: 'Long distance between bed and toilet',
      },
      {
        label: 'Poor signage or wayfinding for residents',
        value: 'Poor signage or wayfinding for residents',
      },
      {
        label: 'Doors not properly secured (wandering risk)',
        value: 'Doors not properly secured (wandering risk)',
      },
      {
        label: 'Non-dementia-friendly design elements',
        value: 'Non-dementia-friendly design elements',
      },
      {
        label: 'High-traffic or congested areas',
        value: 'High-traffic or congested areas',
      },
    ],
  },
  {
    label: 'Time-Related / Shift Factors',
    options: [
      { label: 'Low staffing levels', value: 'Low staffing levels' },
      {
        label: 'Shift change or handover period',
        value: 'Shift change or handover period',
      },
      {
        label: 'Nighttime or early morning (when residents are drowsy)',
        value: 'Nighttime or early morning (when residents are drowsy)',
      },
      {
        label: 'Delayed call bell response time',
        value: 'Delayed call bell response time',
      },
    ],
  },
];

export const IncidentSeverityOptions = [
  {
    label: IncidentSeverityLevelLabel[IncidentSeverityLevel.NEAR_MISS],
    description:
      'No injury but incident could have resulted in harm. Eg: Resident almost fell but was caught by staff. No physical injury or psychological trauma.',
    value: IncidentSeverityLevel.NEAR_MISS,
  },
  {
    label: IncidentSeverityLevelLabel[IncidentSeverityLevel.MILD],
    description:
      'Minor injury or distress. Eg: Small bruise, superficial skin tear. No medical treatment needed.',
    value: IncidentSeverityLevel.MILD,
  },
  {
    label: IncidentSeverityLevelLabel[IncidentSeverityLevel.MODERATE],
    description:
      'Injury or event requiring minor treatment. Eg: Skin tear needing dressing, distress requiring emotional support.',
    value: IncidentSeverityLevel.MODERATE,
  },
  {
    label: IncidentSeverityLevelLabel[IncidentSeverityLevel.SEVERE],
    description:
      'Serious injury or harm requiring hospitalisation or urgent medical care. Eg: Facture, head trauma, suspected abuse with psychological impact.',
    value: IncidentSeverityLevel.SEVERE,
  },
];
