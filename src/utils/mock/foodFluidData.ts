import { FoodFluidAmount, UserRole, type IFoodFluid } from '@/interfaces';

export const foodFluidRecords: IFoodFluid[] = [
  {
    id: 1,
    date: new Date('2023-10-05'),
    breakfast: [
      {
        item: 'Ceral',
        amount: FoodFluidAmount.ONE,
        comment: 'Added honey',
      },
    ],
    morning_tea: [
      {
        item: 'Snack',
        amount: FoodFluidAmount.POINT_TWO_FIVE,
        comment: 'Biscuits',
      },
    ],
    lunch: [
      {
        item: 'Meat',
        amount: FoodFluidAmount.ONE,
        comment: 'Grilled chicken',
      },
      {
        item: 'Pork',
        amount: FoodFluidAmount.ONE,
        comment: 'Grilled chicken',
      },
    ],
    afternoon_tea: [
      {
        item: 'Cofee',
        amount: FoodFluidAmount.ONE,
        comment: 'Green tea',
      },
    ],
    dinner: [
      {
        item: 'Snadwitch',
        amount: FoodFluidAmount.ONE,
        comment: 'Turkey sandwich',
      },
    ],
    supper: [
      {
        item: 'Suppliment',
        amount: FoodFluidAmount.POINT_FIVE,
        comment: 'Protein shake',
      },
    ],
    user: { fullName: 'Chris Hemsworth', designations: [UserRole.CARE_STAFF] },
  },
];
