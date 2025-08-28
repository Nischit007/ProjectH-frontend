export interface DeMortonMobility {
  date: Date;
  // Bed Mobility
  bridge: number;
  roll_onto_side: number;
  lying_to_sitting: number;

  // Chair Mobility
  sit_unsupported_in_chair: number;
  sit_to_stand_from_chair: number;
  sit_to_stand_without_arms: number;

  // Static Balance
  stand_unsupported: number;
  stand_feet_together: number;
  stand_on_toes: number;
  tandem_stand_eyes_closed: number;

  // Walking Ability
  gait_aid_used: string;
  walking_distance: number;
  walking_independence: number;

  // Dynamic Balance
  pick_up_pen: number;
  walks_backwards: number;
  jump: number;
}
