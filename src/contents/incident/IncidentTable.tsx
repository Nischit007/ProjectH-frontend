import { useState } from 'react';
import type { TableProps } from 'antd';

import { useIncidentApi } from '@/apiHooks';
import {
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
  TableResidentDetails,
} from '@/components';
import {
  AppIcon,
  AsyncState,
  Colors,
  IncidentStatus,
  SystemModule,
  type Incident,
  type ITableColumns,
} from '@/interfaces';
import {
  dateFormatter,
  getNextStepIndex,
  getUserWithDesignation,
  IncidentTypeLabels,
} from '@/utils';
import EditIncidentContent from './EditIncidentForm';
import AuditModal from '../audit/AuditModal';

export default function IncidentTable({
  listState,
  selectedKeys,
  setSelectedKey,
  list,
  onEditSuccess,
  hideResidentDetails,
  pagination,
}: {
  listState?: AsyncState;
  list: Incident[];
  pagination?: TableProps['pagination'];
  selectedKeys: number[];
  setSelectedKey: (keys: number[]) => void;
  onEditSuccess: () => void;
  hideResidentDetails?: boolean;
}) {
  const [mode, setMode] = useState<
    'view' | 'edit' | 'version_history' | 'none'
  >('none'); // state of edit module
  const { editHandler } = useIncidentApi();
  const onUpdateFieldHandler = async (payload: Partial<Incident>) => {
    await editHandler(
      {
        id: payload?.id,
        ...payload,
      },
      {
        onSuccess: async () => {
          onEditSuccess();
        },
      }
    );
  };

  const TableColum: ITableColumns<Incident>[] = [
    !hideResidentDetails
      ? {
          title: 'Resident',
          render: (value, record) => {
            return <TableResidentDetails resident={record?.resident} />;
          },
        }
      : {},
    {
      title: 'DATE',
      render: (value, record) => {
        return <DateFormatter date={record?.date} showTime />;
      },
    },

    {
      title: 'INCIDENT ID',
      render: (value, record) => {
        return <div>{record?.incident_id || 'N/A'}</div>;
      },
    },

    {
      title: 'TYPE',
      render: (value, record) => {
        return (
          <div className="whitespace-nowrap">
            {IncidentTypeLabels[record?.incident_type] || 'N/A'}
          </div>
        );
      },
    },

    {
      title: 'LOCATION',
      render: (value, record) => {
        return <div>{record?.location_description || 'N/A'}</div>;
      },
    },
    {
      title: 'DESCRIPTION',
      render: (value, record) => {
        return record?.description ? (
          <ExpandableText text={record?.description} />
        ) : (
          'N/A'
        );
      },
    },

    {
      title: 'REPORTED By',
      render: (value, record) => {
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={dateFormatter(record?.reported_at)}
            fullName={getUserWithDesignation(record?.reported_by)}
          />
        );
      },
    },
    {
      title: 'Last Reported By',
      render: (value, record) => {
        if (!record?.last_reported_at) {
          return <>N/A</>;
        }
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={dateFormatter(record?.last_reported_at)}
            fullName={getUserWithDesignation(record?.last_completed_by)}
          />
        );
      },
    },
    {
      title: 'Last Completed By',
      render: (value, record) => {
        if (
          !record?.last_completed_at ||
          record?.status == IncidentStatus.INPROGRESS
        ) {
          return <>N/A</>;
        }
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={dateFormatter(record?.last_completed_at)}
            fullName={getUserWithDesignation(record?.last_completed_by)}
          />
        );
      },
    },

    {
      title: 'STATUS',
      render: (value, record) => {
        return (
          <MyTag
            value={record?.status}
            onChange={(value) => {
              onUpdateFieldHandler({
                ...record,
                status: value,
              });
            }}
            options={[
              {
                label: 'Complete',
                value: IncidentStatus.COMPLETED,
                color: Colors.GREEN,
              },
              {
                label: 'In Progress',
                value: IncidentStatus.INPROGRESS,
                color: Colors.PURPLE,
              },
            ]}
          />
        );
      },
    },
    {
      title: 'Actions',
      fixed: 'right',
      render: (values, record, index) => {
        return (
          <div className="flex items-center gap-2">
            <MyButton
              iconType={AppIcon.EYE}
              isRounded
              variant="outlined"
              size="middle"
              onClick={() => {
                setMode('view');
                setSelectedKey([index]);
              }}
            />
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {
                    setMode('edit');
                    setSelectedKey([index]);
                  },
                },
                {
                  label: 'Version History',
                  onClick: () => {
                    setMode('version_history');
                    setSelectedKey([index]);
                  },
                },
                {
                  label: record?.is_archive ? 'Unarchive' : 'Archive',
                  onClick: () => {
                    onUpdateFieldHandler({
                      ...record,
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
    <>
      <MyTable
        rowSelection={{
          onChange: (keys) => {
            typeof setSelectedKey === 'function' && setSelectedKey(keys);
          },
          selectedRowKeys: selectedKeys || [],
        }}
        isLoading={listState === AsyncState.LOADING}
        data={list}
        columns={TableColum}
        pagination={pagination}
      />
      {(mode == 'edit' || mode == 'view') && selectedKeys?.length == 1 && (
        <EditIncidentContent
          stepController={
            mode == 'view'
              ? {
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
                }
              : undefined
          }
          onCloseHandler={() => setMode('none')}
          editId={list[selectedKeys[0]]?.id}
          isViewMode={mode == 'view'}
          onSuccessHandler={() => onEditSuccess()}
        />
      )}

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
          type={SystemModule.INCIDENT}
          onClose={() => setMode('none')}
          id={list[selectedKeys?.[0]]?.id}
        />
      )}
    </>
  );
}
