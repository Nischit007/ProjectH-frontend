import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import {
  PageLayout,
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
  AsyncState,
  UserType,
} from '@/interfaces';
import { useUserApi } from '@/apiHooks';
import { useAppSelector } from '@/hooks';
import { Options } from '../helpers';
import { UserTypeLabels } from '@/utils';
import useOptionApi from '@/apiHooks/useOptionApi';

export default function UserPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
  const { list: data, listState } = useAppSelector((state) => state?.user);
  const { getListHander, manageUserHomeHandler } = useUserApi();
  const { home } = useOptionApi();
  useEffect(() => {
    getListHander();
  }, []);

  const onAssignHome = async (payload: any) => {
    await manageUserHomeHandler(payload, {
      onSuccess: async () => {
        await getListHander();
      },
    });
  };

  const TableColum: ITableColumns<IUser>[] = [
    {
      title: 'Name',
      render: (value, record) => {
        return (
          <EntityCard
            description={record?.username}
            fullName={record?.full_name}
            profile={record?.profile_photo}
          />
        );
      },
    },
    {
      title: 'Phone',
      render: (value, record) => {
        return <div>{record?.contact || 'N/A'}</div>;
      },
    },
    {
      title: 'Type',
      render: (value, record) => {
        return <div>{UserTypeLabels[record?.type] || 'N/A'}</div>;
      },
    },
    {
      title: 'Employee Type',
      render: (value, record) => {
        if (!record?.employment_type) {
          return 'N/A';
        }
        return (
          <MyTag
            viewMode
            value={record?.employment_type}
            options={Options.employmentType}
          />
        );
      },
    },
    {
      title: 'Assigned Home',
      render: (value, record) => {
        if (record?.type === UserType.ADMIN) {
          return <></>;
        }
        return (
          <MyTag
            onChange={(newState: string[]) => {
              const payload: {
                assign: { user: number; home: string }[];
                unassign: { user: number; home: string }[];
              } = {
                assign: [],
                unassign: [],
              };
              newState?.map((e: string) => {
                const isContainsInPrevState = record?.homes?.some(
                  (_e) => _e?.id == e
                );
                if (!isContainsInPrevState) {
                  payload?.assign.push({ user: record?.id, home: e });
                }
              });

              record?.homes?.map((e) => {
                const isContainsInNewState = newState?.some(
                  (_e: string) => _e == e?.id
                );
                if (!isContainsInNewState) {
                  payload?.unassign.push({ user: record?.id, home: e?.id });
                }
              });
              onAssignHome(payload);
            }}
            multipleValue
            styles={{ minWidth: 200 }}
            value={record?.homes?.map((e) => e?.id)}
            options={home?.list?.map((e) => {
              return {
                label: e?.name,
                value: e?.id,
              };
            })}
          />
        );
      },
    },
    {
      title: 'Joined on',
      render: (value, record) => {
        return record?.created_at ? (
          <DateFormatter date={record?.created_at} showTime />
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
      <div className="h-full overflow-x-scroll rounded-lg bg-white p-4">
        <MyTable
          rowSelection={{
            onChange: (keys) => {
              setSelectedKey(keys);
            },
            selectedRowKeys: selectedKeys,
          }}
          isLoading={listState == AsyncState.LOADING}
          data={data}
          columns={TableColum}
        />
        <Outlet />
      </div>
    </PageLayout>
  );
}
