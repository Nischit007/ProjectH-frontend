import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import { users } from '@/utils/mock/userData';
import { PageLayout } from '@/components/layouts';
import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
} from '@/components';
import { AppIcon, type ITableColumns, type IUser, Colors } from '@/interfaces';

export default function UserPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
  const TableColum: ITableColumns<IUser>[] = [
    {
      title: 'Name',
      render: (value, record) => {
        return (
          <EntityCard
            description={record?.user_name}
            fullName={record?.full_name}
            profile={record?.photo}
          />
        );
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
    {
      title: 'Joined on',
      render: (value, record) => {
        return <DateFormatter date={record?.joinedOn} showTime />;
      },
    },
    {
      title: 'Actions',
      render: (values, record) => {
        return (
          <div className="flex items-center gap-2">
            <MyButton
              iconType={AppIcon.EYE}
              isRounded
              onClick={() => navigate(PageLinks.USER.DETAILS(record.id))}
              variant="outlined"
              size="middle"
            />
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {},
                },
                {
                  label: 'Archive',
                  onClick: () => {},
                },
              ]}
            />
          </div>
        );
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
            iconType={AppIcon.ADD}
            name="Create"
            color="primary"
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
