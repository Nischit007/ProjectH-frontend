import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import { documents } from '@/utils/mock/documentData';
import {
  PageLayout,
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import { AppIcon, type ITableColumns, type IDocument } from '@/interfaces';
import { DocumentCategoryLabels } from '@/utils';
import { DocumentCard } from '../components';

export default function DocumentPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
  const TableColum: ITableColumns<IDocument>[] = [
    {
      title: 'TITLE',
      render: (value, record) => {
        return (
          <DocumentCard fileName={record?.file_name} title={record?.title} />
        );
      },
    },

    {
      title: 'Resident',
      render: (value, record) => {
        return (
          <EntityCard
            description={record?.resident?.room}
            fullName={record?.resident?.full_name}
            profile={record?.resident?.photo}
          />
        );
      },
    },

    {
      title: 'CATEGORY',
      render: (value, record) => {
        return <div> {DocumentCategoryLabels[record?.category]}</div>;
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
            description={record?.user.designations?.join(', ')}
            fullName={record?.user.fullName}
          />
        );
      },
    },

    {
      title: 'Actions',
      render: () => {
        return (
          <div className="flex items-center gap-2">
            <MyButton
              iconType={AppIcon.EYE}
              isRounded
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
      <div className="h-full rounded-lg bg-white p-4">
        <MyTable
          rowSelection={{
            onChange: (keys) => {
              setSelectedKey(keys);
            },
            selectedRowKeys: selectedKeys,
          }}
          data={documents}
          columns={TableColum}
        />
        <Outlet />
      </div>
    </PageLayout>
  );
}
