import type { IUser } from "./user.interface";


export enum OxygenTherapy{
    RA = 'ra',
    NP = 'mild',
    HUDSON_MASK = 'hudson_mask',
    OTHER = 'other',
}

export enum ConsciousState{
    ALERT = 'alert',
    VERBAL = 'verbal',
    PAIN = 'pain',
    UNRESPONSIVE = 'unresponsive',
}


export interface IVitalSign {
    id: number;
    date: Date;
    temperature: number; 
    heart_rate: number;
    respiratory_rate: number;

    blood_pressure: {
      systolic: number; 
      diastolic: number; 
    };
    o2_saturation: number;
    oxygen_therapy: OxygenTherapy;
    o2_flow_rate: number; 
    weight:number;
    bgl:number;
    conscious_state: ConsciousState;
    notes: string;
    user: Partial<IUser>;
  }