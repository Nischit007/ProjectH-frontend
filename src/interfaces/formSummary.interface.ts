import type { IUser } from "./user.interface";

export interface IFormSummary {
  id: number;
  form_title: string;
  conducted_by: Partial<IUser>;
  conducted_date: Date;
  last_update: Date;
}