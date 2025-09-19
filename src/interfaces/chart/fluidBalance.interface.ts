import type { IUser } from '../user.interface';

export interface IFluidBalance {
  id: number;
  date: Date;
  fluid_intake: {
    time: Date;
    type: string[];
    amount: number;
    comment: string;
  }[];
  fluid_output: {
    time: Date;
    type: string[];
    amount: number;
    comment: string;
  }[];
  user: Partial<IUser>;
}

export interface IFluidBalanceList {
  id: string;
  date: Date;
  day: {
    total_intake: number;
    total_output: number;
    balance: number;
  };
  night: {
    total_intake: number;
    total_output: number;
    balance: number;
  };
}
