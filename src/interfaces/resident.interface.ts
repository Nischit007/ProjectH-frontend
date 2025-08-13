export enum ResidentGroupEnum {
  PERMANENT = 'permanent',
  RESPITE = 'respite',
  PALLIATIVE = 'palliative',
  TRANSITIONAL = 'transitional',
  DEMENTIA_SPECIFIC = 'dementia-specific',
}

export enum ResidentStatusEnum {
  ACTIVE = 'active',
  HOSPITAL = 'hospital',
  SOCIAL_LEAVE = 'social_leave',
  DISCHARGED = 'discharged',
  DECEASED = 'deceased',
}

export interface IResident {
  id: number;
  unique_id: string;
  full_name: string;
  email: string;
  phone: string;
  address: string;
  photo: string;
  room: string;
  admission_date: Date;
  birth_date?: Date;
  group: ResidentGroupEnum[];
  status: ResidentStatusEnum;
}
