import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import { PageLayout } from '@/components/layouts';
import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
} from '@/components';
import {
  AppIcon,
  type ITableColumns,
  type IUser,
  Colors,
  AsyncListState,
  UserEmploymentType,
  UserRole,
} from '@/interfaces';
import { useUserApi } from '@/apiHooks';
import { useAppSelector } from '@/hooks';

export default function UserPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
  const { data, state } = useAppSelector((state) => state?.user);
  const { getListHander } = useUserApi();

  useEffect(() => {
    getListHander();
  }, []);

  const TableColum: ITableColumns<IUser>[] = [
    {
      title: 'Name',
      render: (value, record) => {
        return (
          <EntityCard
            description={record?.username}
            fullName={record?.fullName}
            profile={record?.profilePhoto}
          />
        );
      },
    },
    {
      title: 'Phone',
      render: (value, record) => {
        return <div>{record?.phoneNumber}</div>;
      },
    },
    {
      title: 'Employee Type',
      render: (value, record) => {
        if (!record?.employmentType) {
          return 'N/A';
        }
        return (
          <MyTag
            viewMode
            value={record?.employmentType}
            options={[
              {
                label: 'Full Time',
                value: UserEmploymentType.FULL_TIME,
                color: Colors.RED,
              },
              {
                label: 'Part Time',
                value: UserEmploymentType.PART_TIME,
                color: Colors.BLUE,
              },
              {
                label: 'Contracted',
                value: UserEmploymentType.CONTRACTED,
                color: Colors.EMERALD,
              },
              {
                label: 'Casual',
                value: UserEmploymentType.CASUAL,
                color: Colors.AMBER,
              },
            ]}
          />
        );
      },
    },
    {
      title: 'Designation',
      render: (value, record) => {
        if (!record?.designations?.length) {
          return 'N/A';
        }
        return (
          <MyTag
            multipleValue
            viewMode
            styles={{
              width: '200px',
            }}
            value={record?.designations}
            options={[
              {
                label: 'Super Admin',
                value: UserRole.SUPER_ADMIN,
              },
              {
                label: 'Doctor',
                value: UserRole.DOCTOR,
              },
              {
                label: 'Clinical Manager',
                value: UserRole.CLINICAL_MANAGER,
              },
              {
                label: 'Registered Nurse',
                value: UserRole.REGISTERED_NURSE,
              },
              {
                label: 'Care Staff',
                value: UserRole.CARE_STAFF,
              },
            ]}
          />
        );
      },
    },
    {
      title: 'Joined on',
      render: (value, record) => {
        return record?.joinedDate ? (
          <DateFormatter date={record?.joinedDate} showTime />
        ) : (
          'N/A'
        );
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
          isLoading={state == AsyncListState.LOADING}
          data={data}
          columns={TableColum}
        />
        <Outlet />
      </div>
    </PageLayout>
  );
}
