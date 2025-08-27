import type { IUser } from '../user.interface';

export enum BreakfastItem {
    CEREAL = 'cereal',
    MILK = 'milk',
    YOGHURT = 'yoghurt',
    HOT_BREAKFAST = 'hot_breakfast',
    BREAD='bread',
    FRUIT='fruit',
    JUICE='juice',
    SUPPLEMENT='supplement'
  }

  export enum TeaItem {
    SNACK = 'snack',
    JUICE_TEA_COFFEE='juice_tea_coffee',
    SUPPLEMENT='supplement'
  }

  export enum LunchDinnerItem {
    SOUP = 'soup',
    MEAT = 'meat',
    POTATO_RICE = 'potato_rice',
    VEGIES_SALAD = 'vegies_salad',
    BREAD='bread',
    FRUIT='fruit',
    DESSERT='dessert',
    JUICE='juice',
    SUPPLEMENT='supplement',
    SANDWICH='sandwitch'
  }




  export enum Amount {
   ZERO = 0,
   POINT_TWO_FIVE = 0.25,
   POINT_FIVE = 0.5,
   POINT_SEVEN_FIVE = 0.75,
   ONE = 1
  }


export interface IFoodFluid {
  id: number;
  date: Date;
  breakfast: {
    food_item: BreakfastItem;
    amount: Amount;
    comment: string;
  }[];
  morning_tea: {
    food_item: TeaItem;
    amount: Amount;
    comment: string;
  }[];
  lunch: {
    food_item: LunchDinnerItem;
    amount: Amount;
    comment: string;
  }[];
  afternoon_tea: {
    food_item: TeaItem;
    amount: Amount;
    comment: string;
  }[];
  dinner: {
    food_item: LunchDinnerItem;
    amount: Amount;
    comment: string;
  }[];
  supper: {
    food_item: TeaItem;
    amount: Amount;
    comment: string;
  }[];
  user: Partial<IUser>;
}