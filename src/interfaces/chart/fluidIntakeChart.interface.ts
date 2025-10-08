import type { IUser } from '../user.interface';

export interface IFluidIntake {
  id: number;
  date: Date;
  type: 'target' | 'restriction';
  amount: number;
  fluid_intake_record: {
    time: Date;
    fluid_type: string[];
    amount: number;
  }[];
  user: Partial<IUser>;
}
