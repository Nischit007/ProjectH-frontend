import type { ITableColumns } from '@/interfaces';
import { Table } from 'antd';

interface IProps {
  columns: ITableColumns<any>[];
  data: any[];
  virtual?: boolean;
  isLoading?: boolean;
  hideHeader?: boolean;
  onRowClickHandler?: (data: any, index: number) => void;
}

function MyTable({
  columns,
  data,
  virtual,
  isLoading,
  onRowClickHandler,
  hideHeader,
}: IProps) {
  const onRowClick = (data: any, index: number): void => {
    typeof onRowClickHandler === 'function' && onRowClickHandler(data, index);
  };
  return (
    <Table
      virtual={virtual}
      onRow={(data, index) => {
        return {
          onClick: () => onRowClick(data, index as number),
        };
      }}
      showHeader={!hideHeader}
      loading={isLoading}
      columns={columns}
      dataSource={data}
      pagination={false}
    />
  );
}

export default MyTable;
