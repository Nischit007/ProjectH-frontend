import type { Floor, Home, IResident, IUser } from '@/interfaces';

export interface OptionState {
  home: {
    list: Home[];
    record: Record<string, Home>;
  };
  resident: {
    list: IResident[];
    record: Record<string, IResident>;
  };
  user: {
    list: IUser[];
    record: Record<string, IUser>;
  };
  floor: {
    list: Floor[];
    record: Record<string, Floor>;
  };
}
