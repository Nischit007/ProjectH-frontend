export interface MiniNutritionalAssessment {
  food_intake_decline: 0 | 1 | 2;
  weight_loss_last_3_months: 0 | 1 | 2 | 3;
  mobility: 0 | 1 | 2;
  psychological_stress: 0 | 2;
  neuropsychological_problems: 0 | 1 | 2;
  bmi_category: 0 | 1 | 2 | 3;

  // Assessment Section (for in-depth)
  lives_independently: 0 | 1;
  takes_3_plus_prescriptions: 0 | 1;
  pressure_sores_skin_ulcers: 0 | 1;
  meals_per_day: 0 | 1 | 2;
  fruits_vegetables_daily: 0 | 1;
  fluid_intake_per_day: 0 | 0.5 | 1;
  mode_of_feeding: 0 | 1 | 2;
  self_view_of_nutritional_status: 0 | 1 | 2;
  health_status_comparison: 0 | 0.5 | 1;
  mid_arm_circumference: 0 | 0.5 | 1;
  calf_circumference: 0 | 1;
  protein_intake: {
    dairy: boolean;
    legumes: boolean;
    meat_daily: boolean;
  };
}
