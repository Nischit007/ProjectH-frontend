import { MyButton, MyTable } from '@/components';
import { PageLayout } from '@/components/layouts';
import { AppIconType, type ITableColumns, type IUser } from '@/interfaces';
import { users } from '@/utils/mock/userData';
import { useState } from 'react';

export default function UserPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const TableColum: ITableColumns<IUser>[] = [
    {
      title: 'Name',
      render: (value, record) => {
        return <div>{record?.full_name}</div>;
      },
    },
    {
      title: 'Phone',
      render: (value, record) => {
        return <div>{record?.phone}</div>;
      },
    },
    {
      title: 'Employee Type',
      render: (value, record) => {
        return <div>{record?.employment_type}</div>;
      },
    },
    {
      title: 'Designation',
      render: (value, record) => {
        return <div>{record?.designation}</div>;
      },
    },
  ];
  return (
    <PageLayout
      title={{
        moduleName: 'Users',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton iconType={AppIconType.ADD} name="Create" />
        </div>
      }
    >
      <div className="rounded-lg bg-white p-4">
        <MyTable
          rowSelection={{
            onChange: (keys) => {
              setSelectedKey(keys);
            },
            selectedRowKeys: selectedKeys,
          }}
          data={users}
          columns={TableColum}
        />
      </div>
    </PageLayout>
  );
}
