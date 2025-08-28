import type { IUser } from '../user.interface';

export enum FoodFluidAmount {
  ZERO = 0,
  POINT_TWO_FIVE = 0.25,
  POINT_FIVE = 0.5,
  POINT_SEVEN_FIVE = 0.75,
  ONE = 1,
}

interface FoodItems {
  item: string;
  amount: FoodFluidAmount;
  comment: string;
}
export interface IFoodFluid {
  id: number;
  date: Date;
  breakfast: FoodItems[];
  morning_tea: FoodItems[];
  lunch: FoodItems[];
  afternoon_tea: FoodItems[];
  dinner: FoodItems[];
  supper: FoodItems[];
  user: Partial<IUser>;
}
