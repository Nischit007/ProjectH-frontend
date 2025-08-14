import type { IUser } from "./user.interface";

export enum BowelContinenceStatus {
    CONTINENT = 'continent',
    BOWEL_OPENED_ON_BEDPAN = 'bowel_opened_on_bedpan',
    INCONTINENCE_OF_FAECES = 'incontinence_of_faeces',
    BOWEL_OPENED_DURING_SCHEDULED_TOILETING = 'bowel_opened_during_scheduled_toileting',
    INCONTINENCE_INTO_PAD_BRIEF= 'incontinence_into_pad_brief',
    INCONTINENCE_IN_BED_CLOTHING='incontinence_in_bed_clothing',
    OTHER='other'
  }

  export enum Type{
    TYPE_1 = 'type_1',
    TYPE_2 = 'type_2',
    TYPE_3 = 'type_3',
    TYPE_4 = 'type_4',
    TYPE_5 = 'type_5',
    TYPE_6 = 'type_6',
    TYPE_7 = 'type_7',
}

export enum Color{
    BROWN = 'brown',
    BLACK = 'black',
    GREEN = 'green',
    PALE = 'pale',
    RED = 'red',
}

export enum BowelOdour{
    NORMAL = 'normal',
    FOUL = 'foul',
    STRONG = 'strong',
    UNUSUALLY_OFFENSIVE = 'unusually_offensive',
    OTHER = 'other',
}

export enum BowelUrgency{
    NONE = 'none',
    MILD = 'mild',
    MODERATE = 'moderate',
    SEVERE = 'severe',
    ACCIDENTAL = 'accidental',
}

export enum BowelQuantity {
    LESS_THAN_QUARTER_CUP = 'less_than_quarter_cup',
    QUARTER_CUP = 'quarter_cup',
    HALF_CUP = 'half_cup',
    THREE_QUARTER_CUP = 'three_quarter_cup',
    ONE_CUP = 'one_cup',
    ONE_AND_HALF_CUPS = 'one_and_half_cups',
    TWO_CUPS_OR_MORE = 'two_cups_or_more',
}


export interface IBowel{
 id: number;
 date: Date;
 bowel_opened:{
 bowel_opened_today:boolean;
 continence_status: BowelContinenceStatus;
 type: Type;
 quantity: BowelQuantity;
 color: Color;
 odour: BowelOdour;
 urgency: BowelUrgency;
 }
 notes: string;
 user: Partial<IUser>;
}