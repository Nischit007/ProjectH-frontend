import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import { MyButton, MyTable, MyTag } from '@/components';
import { PageLayout } from '@/components/layouts';
import { users } from '@/utils/mock/userData';
import {
  AppIconType,
  type ITableColumns,
  type IUser,
  Colors,
} from '@/interfaces';

export default function UserPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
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
      render: () => {
        return (
          <MyTag
            value={'fullTime'}
            options={[
              {
                label: 'Full Time',
                value: 'fullTime',
                color: Colors.RED,
              },
              {
                label: 'Part Time',
                value: 'partTime',
                color: Colors.AMBER,
              },
            ]}
          />
        );
      },
    },
    {
      title: 'Group',
      render: () => {
        return (
          <MyTag
            multipleValue
            viewMode
            styles={{
              width: '200px',
            }}
            value={['superAdmin', 'specialist', 'nurse']}
            options={[
              {
                label: 'Super Admin',
                value: 'superAdmin',
              },
              {
                label: 'Specialist',
                value: 'specialist',
              },
              {
                label: 'Nurse',
                value: 'nurse',
              },
            ]}
          />
        );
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
          <MyButton
            onClick={() => navigate(PageLinks.USER.CREATE)}
            iconType={AppIconType.ADD}
            name="Create"
          />
        </div>
      }
    >
      <div className="h-full rounded-lg bg-white p-4">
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
        <Outlet />
      </div>
    </PageLayout>
  );
}
