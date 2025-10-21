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
  FilterComponent,
} from '@/components';
import {
  AppIcon,
  type ITableColumns,
  type IDocument,
  AsyncState,
  SystemModule,
  type FilterInterface,
} from '@/interfaces';
import {
  convertFilterToListQuery,
  DocumentCategoryLabels,
  getNextStepIndex,
  getResidentNameWithTitle,
} from '@/utils';
import { useDocumentApi } from '@/apiHooks';

import { DocumentCard } from '../components';
import AuditModal from '@/contents/audit/AuditModal';

export default function DocumentPage() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const [mode, setMode] = useState<'none' | 'version_history'>('none');
  const navigate = useNavigate();
  const { getListHander, list, listState } = useDocumentApi();
  const fetchHandler = (query?: FilterInterface) => {
    getListHander(convertFilterToListQuery(query));
  };

  useEffect(() => {
    fetchHandler();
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
      render: (values, record, index) => {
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
                  label: 'Version History',
                  onClick: () => {
                    setSelectedKey([index]);
                    setMode('version_history');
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
        <div className="flex items-center gap-2">
          <FilterComponent
            config={{
              hideLabel: true,
            }}
            onSubmit={(values) => fetchHandler(values)}
            filters={{
              dateRange: true,
              residents: true,
              room_no: true,
              floors: true,
            }}
          />
          <MyButton
            size="middle"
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
          pagination={{
            pageSize: 10,
          }}
        />
        <Outlet />
        {selectedKeys?.length == 1 && mode == 'version_history' && (
          <AuditModal
            stepController={{
              total: list?.length,
              currentIndex: selectedKeys?.[0],
              onChange: (delta) => {
                const nextIndex = getNextStepIndex(
                  delta,
                  list?.length,
                  selectedKeys?.[0] as number
                );
                setSelectedKey([nextIndex]);
              },
            }}
            type={SystemModule.DOCUMENT}
            onClose={() => setMode('none')}
            id={list[selectedKeys?.[0]]?.id}
          />
        )}
      </div>
    </PageLayout>
  );
}
