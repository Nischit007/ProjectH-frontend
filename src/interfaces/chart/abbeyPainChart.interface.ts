import type { IUser } from "../user.interface";


export enum TypeOfPain {
    CHRONIC = 'chronic',
    ACUTE = 'acute',
    ACUTE_ON_CHRONIC = 'acute_on_chronic',
  }
  

export interface IAbbey {
  id: number;
  date: Date;
  vocalisation: 0 | 1 | 2 | 3;
  facial_expression: 0 | 1 | 2 | 3;
  body_language_change: 0 | 1 | 2 | 3;
  behavioural_change: 0 | 1 | 2 | 3;
  physiological_change:0 | 1 | 2 | 3;
  physical_change:0 | 1 | 2 | 3;
  total_pain_score: number;
  type_of_pain: TypeOfPain;
  action_taken: string[]
  notes: string;
  user: Partial<IUser>;
}