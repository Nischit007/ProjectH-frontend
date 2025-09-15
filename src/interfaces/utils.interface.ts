import type { TableColumnProps } from 'antd';
import type { Colors } from './types';
import type { UserType } from './user.interface';
import type { Home } from './home.interface';

export interface ITableColumns<Type> extends TableColumnProps<Type> {}

export interface ISelectOption {
  label?: string | React.ReactNode;
  value?: string | number;
  color?: Colors;
  options?: ISelectOption[];
}

export enum Params {
  ID = 'id',
}

export interface StepController {
  currentIndex: React.Key;
  total: number;
  onChange: (delta: -1 | 1) => void; // 1=> increase, -1=> decrease
}

export interface ApiCallbackFunction {
  onSuccess?: (res: any) => Promise<void>;
  onError?: (error: string) => Promise<void>;
}

export interface Tenant {
  tenantId: string;
  tenantKey: string;
  tenantName: string;
  parentTenant: Tenant;
}

export interface LoginProfile {
  id: number;
  username: string;
  current_home: Home;
  full_name: string;
  homes: Home[];
  profile_photo: string;
  type: UserType;
}

export enum AsyncState {
  IDLE = 'IDLE',
  LOADING = 'loading',
  ERROR = 'error',
}

export interface AsyncResource<t> {
  listState: AsyncState;
  list: t[];

  details?: t;
  detailsState?: AsyncState;
}
