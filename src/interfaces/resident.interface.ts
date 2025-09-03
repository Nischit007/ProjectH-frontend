export enum ResidentGroupEnum {
  PERMANENT = 'PERMANENT',
  RESPITE = 'RESPITE',
  PALLIATIVE = 'PALLIATIVE',
  TRANSITIONAL = 'TRANSITIONAL',
  DEMENTIA_SPECIFIC = 'DEMENTIA_SPECIFIC',
}

export enum ResidentStatusEnum {
  ACTIVE = 'ACTIVE',
  HOSPITAL = 'HOSPITAL',
  SOCIAL_LEAVE = 'SOCIAL_LEAVE',
  DISCHARGED = 'DISCHARGED',
  DECEASED = 'DECEASED',
}

export enum ResidentGender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  NON_BINARY = 'NON_BINARY',
  TRANSGENDER_MALE = 'TRANSGENDER_MALE',
  TRANSGENDER_FEMALE = 'TRANSGENDER_FEMALE',
  GENDERQUEER = 'GENDERQUEER',
  AGENDER = 'AGENDER',
  INTERSEX = 'INTERSEX',
  TWO_SPIRIT = 'TWO_SPIRIT',
  PREFER_NOT_TO_SAY = 'PREFER_NOT_TO_SAY',
}

export enum ResidentLevel {
  FLOOR_1 = 'FLOOR1',
  FLOOR_2 = 'FLOOR2',
  FLOOR_3 = 'FLOOR3',
  FLOOR_4 = 'FLOOR4',
}

export interface IResident {
  id: string;
  title?: string; // MR.,  MRs.,  Dr, Other

  full_name?: string;
  first_name?: string;
  last_name?: string;
  middle_name?: string;

  email: string;
  phone: string;
  address: string;
  photo: string;
  level?: string;
  room: string;
  gender?: ResidentGender;
  languages?: string[];
  marital_status?: string;
  birth_date?: Date;
  admission_date: Date;
  updated_at?: Date;
  groups?: ResidentGroupEnum[];
  status?: ResidentStatusEnum;
}
