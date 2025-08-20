export enum OralHealthAssessmentStatus {
  HEALTHY = 0,
  CHANGES = 1,
  UNHEALTHY = 2,
}
export interface OralHealthAssessment {
  date: Date;

  lips: OralHealthAssessmentStatus;
  tongue: OralHealthAssessmentStatus;
  gums_and_tissue: OralHealthAssessmentStatus;
  saliva: OralHealthAssessmentStatus;
  natural_teeth: OralHealthAssessmentStatus;
  dentrues: OralHealthAssessmentStatus;
  oral_cleanliness: OralHealthAssessmentStatus;
  dental_pain: OralHealthAssessmentStatus;

  // inverventions and strategies
  immediate_nursing_actions: string[];
  customer_wishes_preferences: string[];
  interventions_strategies: string[];

  //  Person centred goals
  short_term_goals: string[];
  long_term_goals: string[];
}
