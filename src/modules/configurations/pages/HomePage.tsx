import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import { PageLayout, MoreOptionMenu, MyButton, MyTable } from '@/components';
import {
  AppIcon,
  type ITableColumns,
  AsyncState,
  type Home,
} from '@/interfaces';
import { useHomeApi } from '@/apiHooks';
import { useAppSelector } from '@/hooks';

export default function HomePage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
  const { list: data, listState } = useAppSelector((state) => state?.home);
  const { getListHander } = useHomeApi();

  useEffect(() => {
    getListHander();
  }, []);

  const TableColum: ITableColumns<Home>[] = [
    {
      title: 'Name',
      render: (value, record) => {
        return <span>{record?.name}</span>;
      },
    },

    {
      title: 'Actions',
      render: () => {
        return (
          <div className="flex items-center gap-2">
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
        moduleName: 'Home',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton
            onClick={() => navigate(PageLinks.HOME.CREATE)}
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
          isLoading={listState == AsyncState.LOADING}
          data={data}
          columns={TableColum}
        />
        <Outlet />
      </div>
    </PageLayout>
  );
}
