import type { IUser } from "../user.interface";

export enum RightEye {
    NORMAL = 'normal',
    SLOW = 'slow',
    NO = 'no',
  }

  export enum LeftEye {
    NORMAL = 'normal',
    SLOW = 'slow',
    NO = 'no',
  }

  export enum RightArm {
    NORMAL = 'normal',
    BASELINE = 'baseline',
    WEAK='weak',
    NO = 'no',
  }

  export enum LeftArm {
    NORMAL = 'normal',
    BASELINE = 'baseline',
    WEAK='weak',
    NO = 'no',
  }

  export enum RightLeg {
    NORMAL = 'normal',
    BASELINE = 'baseline',
    WEAK='weak',
    NO = 'no',
  }

  export enum LeftLeg {
    NORMAL = 'normal',
    BASELINE = 'baseline',
    WEAK='weak',
    NO = 'no',
  }

  export enum Speech {
    CLEAR = 'clear',
    SLURRED = 'slurred',
    INCOHERENT='incoherent',
    NON_VERBAL = 'non_verbal',
  }

  export enum Behavior { 
    ALERT = 'alert ',
    DROWSY = 'drowsy ',
    AGITATED='agitated ',
    DISORIENTED = 'disoriented ',
    LETHARGIC  = 'lethargic', 
    UNRESPONSIVE = 'unresponsive'
  }

  export enum DeliriumIndicators { 
    NONE = 'none ',
    FLUCTUATING_ATTENTION  = 'fluctuating_attention ',
    ALTERED_PERCEPTION='altered_perception',
    HALLUCINATIONS= 'hallucinations',
  }

  export enum RightEyeSize { 
    ONE = 'one',
    TWO  = 'two ',
    THREE='three',
    FOUR= 'four',
    FIVE='five',
    SIX ='six',
    SEVEN='seven'
  }

  export enum LeftEyeSize { 
    ONE = 'one',
    TWO  = 'two ',
    THREE='three',
    FOUR= 'four',
    FIVE='five',
    SIX ='six',
    SEVEN='seven'
  }



export interface NeurologicalChart {
  date: Date;
  eye_opening: 0 | 1 | 2 | 3 | 4;
  verbal_response: 0 | 1 | 2 | 3 | 4 | 5;
  motor_response: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  total: number;
  right_eye_size: RightEyeSize;
  left_eye_size: LeftEyeSize;
  right_eye_reaction: RightEye;
  left_eye_reaction : LeftEye;
  right_arm: RightArm;
  left_arm: LeftArm;
  right_leg: RightLeg;
  left_leg: LeftLeg;
  speech: Speech;
  behavior: Behavior
  delirium_indicators: DeliriumIndicators,
  notes: string;
  user: Partial<IUser>;

}