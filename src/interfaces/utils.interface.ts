import type { TableColumnProps } from 'antd';
import type { Chart, Colors } from './types';
import type { IUser, UserDesignation, UserType } from './user.interface';
import type { Home } from './home.interface';
import type { IResident } from './resident.interface';

export interface ITableColumns<Type> extends TableColumnProps<Type> {}

export interface ISelectOption {
  label?: string | React.ReactNode;
  value?: string | number;
  color?: Colors;
  options?: ISelectOption[];
}

export interface ListQuery {
  resident_id?: string | string[];
  start_date?: Date | string;
  end_date?: Date | string;
  room_no?: string;
  floor_no?: string;
  is_archive?: boolean;
}

export enum SystemModule {
  TASK = 'TASK',
  NOTE = 'NOTE',
  FORM = 'FORM',
  CHART = 'CHART',
  RESIDENT = 'RESIDENT',
  INCIDENT = 'INCIDENT',
  DOCUMENT = 'DOCUMENT',
  WOUND = 'WOUND',
  USER = 'USER',
}
export interface FilterInterface {
  modules: SystemModule[];
  charts: Chart[];
  residents: string[];
  floors: string[];
  room_no: string;
  is_archive?: boolean;
  date?: [start?: string, end?: string];
}

export interface GroupDataByResident<T> {
  resident: Partial<IResident>;
  data: T[];
}

export enum Params {
  ID = 'id',
}
export enum SearchParams {
  ACTIVE_TAB = 'activeTab',
}

export interface StepController {
  currentIndex: number;
  total: number;
  onChange: (delta: -1 | 1) => void; // 1=> increase, -1=> decrease
}

export interface ApiCallbackFunction {
  onSuccess?: (res: any) => Promise<void>;
  onError?: (error: string) => Promise<void>;
}

export interface LoginProfile {
  id: number;
  username: string;
  current_home: Home;
  designation: UserDesignation;
  full_name: string;
  homes: Home[];
  profile_photo: string;
  type: UserType;
  force_password_change: boolean;
  tenant: {
    contact: string;
    email: string;
    id: string;
    key: string;
    logo: string;
    name: string;
    website: string;
  };
}

export enum AsyncState {
  IDLE = 'IDLE',
  LOADING = 'loading',
  ERROR = 'error',
}

export interface AsyncResource<t> {
  lastLoadedId?: string;

  listState: AsyncState;
  list: t[];

  details: t;
  detailsState: AsyncState;
}

export interface Audit {
  id: string;
  revision: string;
  revisionTimestamp: Date;
  revisionType: 'ADD' | 'MOD';
  entity: {
    user: Partial<IUser>;
  };
}
