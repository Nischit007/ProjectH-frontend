import { Table } from 'antd';

import type { ITableColumns } from '@/interfaces';

interface IProps {
  columns: ITableColumns<any>[];
  data: any[];
  virtual?: boolean;
  isLoading?: boolean;
  hideHeader?: boolean;
  onRowClickHandler?: (data: unknown, index: number) => void;
  rowSelection?: {
    selectedRowKeys: React.Key[];
    onChange: (newSelectedRowKeys: React.Key[]) => void;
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
}: IProps) {
  const onRowClick = (data: unknown, index: number): void => {
    typeof onRowClickHandler === 'function' && onRowClickHandler(data, index);
  };
  return (
    <Table
      rowSelection={
        rowSelection && {
          onChange: rowSelection?.onChange,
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
      columns={columns}
      dataSource={data?.map((e, key) => ({ key, ...e }))}
      pagination={false}
    />
  );
}

export default MyTable;
