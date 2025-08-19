import type { FormType } from './types';
import type { IUser } from './user.interface';

export interface Form {
  type: FormType;
  number: string;
  conducted_by: Partial<IUser>;
  conducted_on: Date;
  last_update: Date;
}

export interface MobilityTransferAssessmentForm {
  id: string;
  date: Date;
  reason_for_assessment: string;
  medical_history: string;
  past_history: string;
  present_pain: boolean;
  pain_description: string;
  cognitive_function: string;
  history_of_falls: string;
  number_of_falls_3_months: string;
  medications: string;
  referral_required: boolean;
  referral_professionals: string;
  assessment_management: {
    right_upper_limb: string;
    left_upper_limb: string;
    right_lower_limb: string;
    left_lower_limb: string;
    hands: string;
    head_neck_trunk: string;
  };
  mobility: {
    bed_mobility: {
      status: string;
      equipment_required: string;
    };
    lie_to_sit: {
      status: string;
      equipment_required: string;
    };
    sit_to_stand: {
      status: string;
      equipment_required: string;
    };
    chair_to_chair: {
      status: string;
      equipment_required: string;
    };
    ambulation: string;
    gait_pattern: string;
    locomotion: {
      status: string;
      mobility_aids_required: string;
    };
  };

  balance_and_posture: {
    sitting_balance: {
      status: 'Independent' | 'Staff supervision' | 'Staff assistance';
      equipment_required: string;
    };
    standing_balance: {
      status: 'Independent' | 'Staff supervision' | 'Staff assistance';
      equipment_required: string;
    };
    posture: string;
  };
  interventions_and_goals: {
    planned_interventions: string[];
    referrals_required: string;
    resident_preferences: string;
    associated_risks: string;
    risk_mitigation_strategies: string;
    short_term_goals: string[];
    long_term_goals: string[];
  };
  completion_details: {
    completed_by_name: string;
    designation: string;
    date_completed: Date;
    time_completed: string;
    date_uploaded_to_icare: Date;
  };
}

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

export interface AboutMeAssessmentForm {
  good_day_includes: string[];
  preferred_morning_routine: string[];
  preferred_afternoon_routine: string[];
  preferred_evening_routine: string[];
  preferred_night_routine: string[];

  physical_comfort: string[];
  dislikes: string[];
  when_upset_or_uncomfortable: string[];
  how_to_comfort: string[];
  worries_and_fears: string[];

  high_points: string[];
  low_points: string[];
  best_known_for: string[];
  beliefs_and_practices: string[];
  how_time_is_spent: string[];
  where_lived: string[];
  who_spent_time_with: string[];
  who_knows_me_best: string[];
}
