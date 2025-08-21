export interface DeliriumScreening {
  date: Date;
  // assessment
  age: boolean;
  time: boolean;
  address: boolean;
  year: boolean;
  place_name: boolean;
  recognize_people: boolean;
  birth_date: boolean;
  world_war_2_end: boolean;
  pm_of_australia: boolean;
  count_backwards: boolean;

  // clinical follow-up question
  clinical_interpretation: boolean;

  // DRAT
  age_greater_than_70: boolean;
  visual_impairment: boolean;
  severe_illness: boolean;
  cognitive_impairment: boolean;
  dehydration: boolean;

  // CAM
  acute_onset_and_fluctuating_course: 0 | 1 | 2; // 0=no, 1=yes, 2=uncertain;
  inattention: 0 | 1 | 2; // 0=no, 1=yes, 2=uncertain;
  disorganised_thinking: 0 | 1 | 2; // 0=no, 1=yes, 2=uncertain;
  altered_level_of_consciousness: string;
  has_deliruium_symptoms: boolean;
  medical_officer_notified: boolean;
}
