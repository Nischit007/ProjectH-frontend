import type { TableColumnProps } from 'antd';

export interface ITableColumns<Type> extends TableColumnProps<Type> {}

export interface ISelectOption {
  label?: string | React.ReactNode;
  value?: string | number | null;
}
