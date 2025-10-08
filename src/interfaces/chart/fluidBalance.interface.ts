import type { IUser } from '../user.interface';

export interface IFluidBalanceRecord {
  time: string;
  type: string;
  amount: number;
  comment: string;
}
export interface IFluidBalance {
  id: number;
  date: Date;
  fluid_intake: IFluidBalanceRecord[];
  fluid_output: IFluidBalanceRecord[];
  user: Partial<IUser>;
}
