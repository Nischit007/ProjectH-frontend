import { Table, type TableProps } from 'antd';

import type { ITableColumns } from '@/interfaces';

interface IProps {
  columns: ITableColumns<any>[];
  size?: TableProps['size'];
  data: any[];
  virtual?: boolean;
  isLoading?: boolean;
  hideHeader?: boolean;
  pagination?: TableProps['pagination'];
  onRowClickHandler?: (data: unknown, index: number) => void;
  rowSelection?: {
    selectedRowKeys: number[];
    onChange: (newSelectedRowKeys: number[]) => void;
  };
}

function MyTable({
  columns,
  data,
  virtual,
  isLoading,
  onRowClickHandler,
  hideHeader,
  rowSelection,
  size,
  pagination,
}: IProps) {
  const onRowClick = (data: unknown, index: number): void => {
    typeof onRowClickHandler === 'function' && onRowClickHandler(data, index);
  };
  return (
    <Table
      size={size || 'large'}
      rowSelection={
        rowSelection && {
          onChange: (rowKey) => rowSelection?.onChange(rowKey as number[]),
          selectedRowKeys: rowSelection?.selectedRowKeys,
        }
      }
      virtual={virtual}
      onRow={(data, index) => {
        return {
          onClick: () => onRowClick(data, index as number),
        };
      }}
      showHeader={!hideHeader}
      loading={isLoading}
      columns={columns?.filter((e) => Object.keys(e)?.length > 0)}
      dataSource={data?.map((e, key) => ({ key, ...e }))}
      pagination={
        pagination
          ? {
              ...pagination,
              showQuickJumper: true,
            }
          : false
      }
    />
  );
}

export default MyTable;
