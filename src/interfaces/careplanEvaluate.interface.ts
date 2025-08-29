import type { IUser } from "./user.interface";


export interface ICareplanEvalute {
  id: number;
  date: Date;
  next_evaluation_due: Date;
  note: string;
  user: Partial<IUser>;
}