import type { TableColumnProps } from 'antd';

export interface ITableColumns<Type> extends TableColumnProps<Type> {}

interface SelectOptionType {
  disabled?: boolean;
  className?: string;
  title?: string;
  [name: string]: any;
}

export interface ISelectOption extends SelectOptionType {
  label?: string | React.ReactNode;
  value?: string | number | null;
  children?: Omit<SelectOptionType, 'children'>[];
}
