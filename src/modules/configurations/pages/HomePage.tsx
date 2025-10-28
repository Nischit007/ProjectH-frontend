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

export default function HomePage() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const navigate = useNavigate();
  const { getListHander, list, listState } = useHomeApi();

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
      render: (value, record) => {
        return (
          <div className="flex items-center gap-2">
            <MoreOptionMenu
              menu={[
                {
                  label: 'Edit',
                  onClick: () => {
                    navigate(PageLinks.HOME.EDIT(record?.id));
                  },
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
            size="middle"
            onClick={() => navigate(PageLinks.HOME.CREATE)}
            iconType={AppIcon.ADD}
            name="Create"
            color="primary"
          />
        </div>
      }
    >
      <div className="h-full rounded-lg bg-white p-4">
        <Outlet />
        <MyTable
          rowSelection={{
            onChange: (keys) => {
              setSelectedKey(keys);
            },
            selectedRowKeys: selectedKeys,
          }}
          isLoading={listState == AsyncState.LOADING}
          data={list}
          columns={TableColum}
        />
      </div>
    </PageLayout>
  );
}
