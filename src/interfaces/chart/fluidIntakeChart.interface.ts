import type { IUser } from "../user.interface";

export interface IFluidIntake {
  id: number;
  date: Date;
  fluid_restriction: number;
  target: number;
  status: 'normal' | 'overhydration' | 'underhydration';
  fluid_intake_record: {
    time: Date;
    fluid_type: string[];
    amount: number;
  }[];
  user: Partial<IUser>;
}


