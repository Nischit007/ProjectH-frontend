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
