export interface BehaviourSupportPlanForm {
  person_description: string;
  behaviour_info: {
    description: string;
    occurance: {
      date: string;
      duration: string;
      adverse_consequences: string[];
      related_incidents: string[];
      warning_signs_triggers: string[];
    };
  };
  care_strategies: {
    best_practice_strategies: string[];
    effectiveness_of_strategies: string[];
    record_of_monitoring: string[];
    other_strategies_used: string[];
    other_strategies_considered: string[];
  };
  restrictive_practice_info: {
    how_used: string;
    start_date: string;
    start_date_description: string[];
    duration: string;
    duration_per_occasion: string;
    intended_outcome: string[];
    is_outcome_achieved: string[];
    new_care_needs: string[];
    monitoring_method: string[];
    escalation_method: string[];
    ongoing_need: boolean;
    on_going_need_description: string[];
    can_medication_be_reduced_or_stopped: boolean;
    can_medication_be_reduced_or_stopped_description: string[];
  };
  consultation: string;
}
