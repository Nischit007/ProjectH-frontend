import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import {
  ArchiveComponent,
  DateFormatter,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
  PageLayout,
  TableResidentDetails,
} from '@/components';
import {
  AppIcon,
  type ITableColumns,
  type IResident,
  AsyncState,
  SystemModule,
} from '@/interfaces';
import { useResidentApi } from '@/apiHooks';
import {
  useAuthorization,
  useFilterContext,
  useInvokeFunctionContext,
} from '@/hooks';
import {
  convertFilterToListQuery,
  getNextStepIndex,
  getResidentStatusOptions,
} from '@/utils';

import { ResidentGroupOptions } from '../helpers';
import AuditModal from '@/contents/audit/AuditModal';
import { exportResidentsToExcel } from '@/utils/excel';

export default function ResidentPage() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const [mode, setMode] = useState<'none' | 'version_history'>('none');
  const navigate = useNavigate();
  const { currentHome } = useAuthorization();
  const { addCacheHandlers, applyCacheHandler, haveCacheHandlers } =
    useInvokeFunctionContext();
  const { getListHander, list, listState, editHandler } = useResidentApi();
  const { filter } = useFilterContext();
  const fetchHandler = () => {
    getListHander(convertFilterToListQuery(filter));
  };

  useEffect(() => {
    fetchHandler();
  }, [currentHome?.id, filter]);

  const onUpdateHandler = async (id: string, payload: any) => {
    await editHandler(id, payload, {
      onSuccess: async () => {
        fetchHandler();
      },
    });
  };

  const TableColum: ITableColumns<IResident>[] = [
    {
      title: 'Full Name',
      render: (value, record) => {
        return <TableResidentDetails resident={record} />;
      },
    },
    {
      title: 'Contact',
      render: (value, record) => {
        return <div>{record?.contact}</div>;
      },
    },
    {
      title: 'Admission',
      render: (value, record) => {
        return <DateFormatter date={record?.admission_date} showTime />;
      },
    },
    {
      title: 'Group',
      render: (value, record) => {
        return (
          <MyTag
            onChange={async (value) => {
              addCacheHandlers(`resident-${record.id}-group`, () =>
                onUpdateHandler(`${record?.id}`, {
                  groups: value,
                })
              );
            }}
            multipleValue
            maxTagCount={3}
            styles={{
              width: '250px',
            }}
            value={record?.groups}
            options={ResidentGroupOptions}
          />
        );
      },
    },
    {
      title: 'Status',
      render: (value, record) => {
        return (
          <MyTag
            value={record?.status}
            onChange={async (value) => {
              addCacheHandlers(`resident-${record.id}-status`, () =>
                onUpdateHandler(record?.id, {
                  status: value,
                })
              );
            }}
            options={getResidentStatusOptions()}
          />
        );
      },
    },
    {
      title: 'Actions',
      render: (values, record, index) => {
        return (
          <div className="flex items-center gap-2">
            <MyButton
              iconType={AppIcon.EYE}
              isRounded
              onClick={() => navigate(PageLinks.RESIDENT.DETAILS(record.id))}
              variant="outlined"
              size="middle"
            />
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {
                    navigate(PageLinks.RESIDENT.EDIT(record.id));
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
                  label: record?.is_archive ? 'Unarchive' : 'Archive',
                  onClick: async () => {
                    await onUpdateHandler(record?.id, {
                      is_archive: !record?.is_archive,
                    });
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
        moduleName: 'Residents',
        pageName: 'List',
      }}
      rightChildren={
        <div className="flex items-center gap-2">
          <MyButton
            onClick={() => navigate(PageLinks.RESIDENT.CREATE)}
            iconType={AppIcon.ADD}
            name="Resident"
            size="middle"
            color="primary"
          />
          <ArchiveComponent
            otherMenu={[
              {
                label: 'Export to XLSX',
                onClick: () => exportResidentsToExcel(list),
              },
            ]}
          />

          {haveCacheHandlers && (
            <MyButton
              color="green"
              onClick={() => applyCacheHandler()}
              name="Appy Chanages"
              iconType={AppIcon.SAVE}
              size="middle"
            />
          )}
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
          isLoading={listState === AsyncState.LOADING}
          data={list}
          columns={TableColum}
          pagination={{
            pageSize: 10,
          }}
        />
        {selectedKeys?.length == 1 && mode == 'version_history' && (
          <AuditModal
            onClose={() => {
              setMode('none');
            }}
            type={SystemModule.RESIDENT}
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
            id={list[selectedKeys?.[0]]?.id}
          />
        )}
      </div>
    </PageLayout>
  );
}
