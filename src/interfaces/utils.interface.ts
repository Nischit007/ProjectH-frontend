import type { TableColumnProps } from 'antd';
import type { Colors } from './types';

export interface ITableColumns<Type> extends TableColumnProps<Type> {}

export interface ISelectOption {
  label: string | React.ReactNode;
  value: string | number;
  color?: Colors;
}

export enum Params {
  ID = 'id',
}
