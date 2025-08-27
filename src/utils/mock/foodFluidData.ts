import { Amount, BreakfastItem, LunchDinnerItem, TeaItem, type IFoodFluid } from "@/interfaces";

export const foodFluidRecords: IFoodFluid[] = [
    {
      id: 1,
      date: new Date('2023-10-05'),
      breakfast: [
        {
          food_item: BreakfastItem.CEREAL,
          amount: Amount.ONE,
          comment: 'Added honey',
        },
        {
          food_item: BreakfastItem.CEREAL,
          amount: Amount.ONE,
          comment: 'Added honey',
        },
      ],
      morning_tea: [
        {
          food_item: TeaItem.SNACK,
          amount: Amount.POINT_TWO_FIVE,
          comment: 'Biscuits',
        },
      ],
      lunch: [
        {
          food_item: LunchDinnerItem.MEAT,
          amount: Amount.ONE,
          comment: 'Grilled chicken',
        },
      ],
      afternoon_tea: [
        {
          food_item: TeaItem.JUICE_TEA_COFFEE,
          amount: Amount.ONE,
          comment: 'Green tea',
        },
      ],
      dinner: [
        {
          food_item: LunchDinnerItem.SANDWICH,
          amount: Amount.ONE,
          comment: 'Turkey sandwich',
        },
      ],
      supper: [
        {
          food_item: TeaItem.SUPPLEMENT,
          amount: Amount.POINT_FIVE,
          comment: 'Protein shake',
        },
      ],
      user: { full_name:'Chris Hemsworth',designation:'Registered Nurse' } 
    },
  ];