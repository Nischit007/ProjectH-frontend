import type { IResident } from './resident.interface';
import type { IUser } from './user.interface';

export enum IncidentStatus {
  COMPLETED = 'COMPLETE',
  INPROGRESS = 'INPROGRESS',
}

export enum IncidentType {
  FALL = 'FALL',
  SKIN_WOUND = 'SKIN_WOUND',
  MEDICATION = 'MEDICATION',
  BEHAVIOURAL_PSYCHOLOGICAL = 'BEHAVIOURAL_PSYCHOLOGICAL',
  ENVIRONMENTAL_FACILITY = 'ENVIRONMENTAL_FACILITY',
  FINANCIAL_ADMINISTRATIVE = 'FINANCIAL_ADMINISTRATIVE',
}
export enum IncidentSeverityLevel {
  NEAR_MISS = 'NEAR_MISS',
  MILD = 'MILD',
  MODERATE = 'MODERATE',
  SEVERE = 'SEVERE',
}

export enum SIRSPriority {
  PRIORITY_1 = 'PRIORITY_1',
  PRIORITY_2 = 'PRIORITY_2',
}
export interface Incident {
  // Basic identifiers
  id: string;
  incident_id: string;
  date: Date;
  is_archive: boolean;
  // Related entities
  resident: IResident;
  supervisor_name: string;

  // witness
  witness: boolean;
  witness_name: string;

  // Incident details
  location_description: string;
  severity_level: IncidentSeverityLevel;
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

  last_completed_at: Date;
  last_completed_by: IUser;
  last_reported_at: Date;
  last_reported_by: IUser;
  reported_at: Date;
  reported_by: IUser;
}
