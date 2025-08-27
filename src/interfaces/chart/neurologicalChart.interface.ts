import type { IUser } from '../user.interface';

export enum EyeReaction {
  NORMAL = 'normal',
  SLOW = 'slow',
  NO = 'no',
}

export enum Strength {
  NORMAL = 'normal',
  BASELINE = 'baseline',
  WEAK = 'weak',
  NO = 'no',
}

export enum Speech {
  CLEAR = 'clear',
  SLURRED = 'slurred',
  INCOHERENT = 'incoherent',
  NON_VERBAL = 'non_verbal',
}

export enum Behavior {
  ALERT = 'alert',
  DROWSY = 'drowsy',
  AGITATED = 'agitated',
  DISORIENTED = 'disoriented',
  LETHARGIC = 'lethargic',
  UNRESPONSIVE = 'unresponsive',
}

export enum DeliriumIndicators {
  NONE = 'none',
  FLUCTUATING_ATTENTION = 'fluctuating_attention',
  ALTERED_PERCEPTION = 'altered_perception',
  HALLUCINATIONS = 'hallucinations',
}

export enum EyeSize {
  ONE = 1,
  TWO = 2,
  THREE = 3,
  FOUR = 4,
  FIVE = 5,
  SIX = 6,
  SEVEN = 7,
}

export interface NeurologicalChart {
  date: Date;
  eye_opening: 0 | 1 | 2 | 3 | 4;
  verbal_response: 0 | 1 | 2 | 3 | 4 | 5;
  motor_response: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  total: number;
  right_eye_size: EyeSize;
  left_eye_size: EyeSize;
  right_eye_reaction: EyeReaction;
  left_eye_reaction: EyeReaction;
  right_arm: Strength;
  left_arm: Strength;
  right_leg: Strength;
  left_leg: Strength;
  speech: Speech;
  behavior: Behavior;
  delirium_indicators: DeliriumIndicators;
  notes: string;
  user: Partial<IUser>;
}
