import type { IUser } from "../user.interface";



export interface IFluidBalance {
  id: number;
  date: Date;
  fluid_intake: {
    time: Date;
    intake_type: string[];
    amount: number;
    comment: string;
  }[];
  fluid_output: {
    time: Date;
    output_type: string[];
    amount: number;
    comment: string;
  }[];
  user: Partial<IUser>;
}