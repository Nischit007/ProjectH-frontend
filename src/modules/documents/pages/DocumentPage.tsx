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
} from '@/components';
import {
  AppIcon,
  type ITableColumns,
  type IDocument,
  AsyncState,
} from '@/interfaces';
import { DocumentCategoryLabels, getResidentNameWithTitle } from '@/utils';
import { useDocumentApi } from '@/apiHooks';

import { DocumentCard } from '../components';

export default function DocumentPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
  const { getListHander, list, listState } = useDocumentApi();
  useEffect(() => {
    getListHander();
  }, []);
  const TableColum: ITableColumns<IDocument>[] = [
    {
      title: 'Title',
      render: (value, record) => {
        return (
          <DocumentCard
            fileName={record?.file_name}
            title={record?.file_name}
          />
        );
      },
    },

    {
      title: 'Resident',
      render: (value, record) => {
        return (
          <EntityCard
            description={`Room: ${record?.resident?.room}`}
            fullName={getResidentNameWithTitle(record?.resident)}
            profile={record?.resident?.photo}
          />
        );
      },
    },

    {
      title: 'CATEGORY',
      render: (value, record) => {
        return <div> {DocumentCategoryLabels[record?.category] || 'N/A'}</div>;
      },
    },

    {
      title: 'UPLOADED ON',
      render: (value, record) => {
        return <DateFormatter date={record?.uploaded_on} showTime />;
      },
    },

    {
      title: 'UPDATED BY',
      render: (value, record) => {
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={record?.user.designation}
            fullName={record?.user.full_name}
          />
        );
      },
    },

    {
      title: 'Actions',
      render: (values, record) => {
        return (
          <div className="flex items-center gap-2">
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {
                    navigate(PageLinks.DOCUMENT.EDIT(record?.id));
                  },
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
        moduleName: 'Documents',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton
            onClick={() => navigate(PageLinks.DOCUMENT.CREATE)}
            iconType={AppIcon.ADD}
            name="Create"
            color="primary"
          />
        </div>
      }
    >
      <div className="h-full overflow-scroll rounded-lg bg-white p-4">
        <MyTable
          rowSelection={{
            onChange: (keys) => {
              setSelectedKey(keys);
            },
            selectedRowKeys: selectedKeys,
          }}
          isLoading={listState === AsyncState.LOADING}
          data={list}
          columns={TableColum}
        />
        <Outlet />
      </div>
    </PageLayout>
  );
}
