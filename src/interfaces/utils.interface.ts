import type { TableColumnProps } from 'antd';
import type { Colors } from './types';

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
  onError?: (error: any) => Promise<void>;
}

export interface Tenant {
  tenantId: number;
  tenantKey: string;
  tenantName: string;
  parentTenant: Tenant;
}

export interface LoginProfile {
  id: number;
  username: string;
  fullName: string;
  currentTenant: Tenant;
  originTenant: Tenant;
  siblingTenants: Tenant[];
  profilePhoto: string;
}

export enum AsyncListState {
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error',
}

export interface AsyncList<t> {
  state: AsyncListState;
  data: t[];
}
