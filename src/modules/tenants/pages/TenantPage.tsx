import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import {
  PageLayout,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import {
  AppIcon,
  type ITableColumns,
  AsyncState,
  type ITenant,
} from '@/interfaces';
import { useTenantApi } from '@/apiHooks';
import { useAppSelector } from '@/hooks';

export default function TenantPage() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const navigate = useNavigate();
  const { list: data, listState } = useAppSelector((state) => state?.tenant);
  const { getListHander } = useTenantApi();

  useEffect(() => {
    getListHander();
  }, []);

  const TableColum: ITableColumns<ITenant>[] = [
    {
      title: 'Name',
      render: (value, record) => {
        return (
          <EntityCard
            fullName={record?.tenant_name}
            profile={record?.tenant_logo}
          />
        );
      },
    },
    {
      title: 'Phone',
      render: (value, record) => {
        return <div>{record?.tenant_contact || 'N/A'}</div>;
      },
    },
    {
      title: 'Admin',
      render: (value, record) => {
        return (
          <EntityCard
            fullName={record?.user_full_name}
            profile={record?.user_photo}
            description={record?.username}
          />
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
              onClick={() => navigate(PageLinks.TENANT.DETAILS(record.id))}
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
        moduleName: 'Tenant',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton
            onClick={() => navigate(PageLinks.TENANT.CREATE)}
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
          pagination={{
            pageSize: 10,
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
