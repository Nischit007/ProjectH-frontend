export enum ResidentGroupEnum {
  PERMANENT = 'permanent',
  RESPITE = 'respite',
  PALLIATIVE = 'palliative',
  TRANSITIONAL = 'transitional',
  DEMENTIA_SPECIFIC = 'dementia_specific',
}

export enum ResidentStatusEnum {
  ACTIVE = 'active',
  HOSPITAL = 'hospital',
  SOCIAL_LEAVE = 'social_leave',
  DISCHARGED = 'discharged',
  DECEASED = 'deceased',
}

export enum ResidentGender {
  MALE = 'male',
  FEMALE = 'female',
  NON_BINARY = 'non_binary',
  TRANSGENDER_MALE = 'transgender_male',
  TRANSGENDER_FEMALE = 'transgender_female',
  GENDERQUEER = 'genderqueer',
  AGENDER = 'agender',
  INTERSEX = 'intersex',
  TWO_SPIRIT = 'two_spirit',
  PREFER_NOT_TO_SAY = 'prefer_not_to_say',
}

export enum ResidentLevel {
  FLOOR_1 = 'floor_1',
  FLOOR_2 = 'floor_2',
  FLOOR_3 = 'floor_3',
  FLOOR_4 = 'floor_4',
}

export interface IResident {
  id: number;
  title?: string; // MR.,  MRs.,  Dr, Other
  unique_id?: string;
  full_name: string;
  email: string;
  phone: string;
  address: string;
  photo: string;
  level?: string;
  room: string;
  gender?: ResidentGender;
  admission_date: Date;
  languages?: string[];
  marital_status?: string;
  birth_date?: Date;
  group?: ResidentGroupEnum[];
  status?: ResidentStatusEnum;
}
