import type { IResident } from './resident.interface';
import type { IUser } from './user.interface';

export enum IncidentStatus {
  COMPLETED = 'completed',
  INPROGRESS = 'inprogress',
}

export enum IncidentType {
  FALL = 'fall',
  SKIN_WOUND = 'skin_wound',
  MEDICATION = 'medication',
  BEHAVIOURAL_PSYCHOLOGICAL = 'behavioural_psychological',
  ENVIRONMENTAL_FACILITY = 'environmental_facility',
  FINANCIAL_ADMINISTRATIVE = 'financial_administrative',
}
export enum InicidentSeverityLevel {
  NEAR_MISS = 'near_miss',
  MILD = 'mild',
  MODERATE = 'moderate',
  SEVERE = 'severe',
}

export enum SIRSPriority {
  PRIORITY_1 = 'priority_1',
  PRIORITY_2 = 'priority_2',
}
export interface Incident {
  // Basic identifiers
  id: string;
  incident_id: string;
  reported_at: Date;

  // Related entities
  resident: IResident;
  reported_by: Partial<IUser>;
  supervisor_name: string;

  // witness
  witness: boolean;
  witness_name: string;

  // Incident details
  location_description: string;
  severity_level: InicidentSeverityLevel;
  incident_type: IncidentType;
  type_classification: string;
  description: string;
  immediate_action: string;
  environmental_conditions: string[];

  // Pre-incident condition
  had_pre_incident_condition_change: boolean;
  pre_incident_condition_change_details: string;

  // SIRS section
  sirs_applicable: boolean;
  sirs_category: string;
  sirs_priority_level: SIRSPriority;
  sirs_reported_to_commission: boolean;
  sirs_reported_to_commission_at: Date;

  // Medical attention
  medical_attention_administered: boolean;
  medical_attention_types_provided: string[];
  medical_attention_description: string;

  // Corrective actions
  corrective_actions_required: boolean;
  corrective_actions_added: boolean;
  corrective_actions_description: string;

  // Manager notification
  manager_informed: boolean;
  manager_informed_at: Date;
  manager_name: string;

  // Root cause analysis
  contributing_factors: string[];
  root_cause_identified: boolean;
  root_cause_description: string;
  root_cause_eliminated: boolean;
  root_cause_elimination_method: string;

  // Filess
  files: string[];

  // Sign-off & follow-up
  follow_up_required: boolean;
  follow_up_responsible_person: string;
  investigator_name: string;

  // Status & metadata
  status: IncidentStatus;
  created_at: Date;
}
