import { useState } from 'react';

import { useIncidentApi } from '@/apiHooks';
import {
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
} from '@/components';
import { useAppDispatch } from '@/hooks';
import {
  AppIcon,
  AsyncState,
  Colors,
  IncidentStatus,
  SystemModule,
  type Incident,
  type ITableColumns,
} from '@/interfaces';
import { IncidentActions } from '@/store';
import {
  dateFormatter,
  getNextStepIndex,
  getResidentNameWithTitle,
  IncidentTypeLabels,
} from '@/utils';
import EditIncidentContent from './EditIncidentForm';
import AuditModal from '../audit/AuditModal';
import type { TableProps } from 'antd';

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
  const dispatch = useAppDispatch();
  const onUpdateFieldHandler = async (
    index: number,
    payload: Partial<Incident>
  ) => {
    const details = list[index];
    await editHandler(
      {
        id: details?.id,
        ...payload,
      },
      {
        onSuccess: async (res) => {
          const tempState = [...list];
          tempState[index] = {
            ...tempState[index],
            ...res?.data,
          };
          dispatch(IncidentActions.setList(tempState));
        },
      }
    );
  };

  const TableColum: ITableColumns<Incident>[] = [
    !hideResidentDetails
      ? {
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
        return <div>{record?.incident_id}</div>;
      },
    },

    {
      title: 'TYPE',
      render: (value, record) => {
        return (
          <div className="whitespace-nowrap">
            {IncidentTypeLabels[record?.incident_type]}
          </div>
        );
      },
    },

    {
      title: 'LOCATION',
      render: (value, record) => {
        return <div>{record?.location_description}</div>;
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
      title: 'REPORTED',
      render: (value, record) => {
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={dateFormatter(record?.reported_at)}
            fullName={`${record?.reported_by?.full_name}`}
          />
        );
      },
    },
    {
      title: 'Last Completed',
      render: (value, record) => {
        if (!record?.last_completed_at) {
          return <>N/A</>;
        }
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={dateFormatter(record?.last_completed_at)}
            fullName={`${record?.last_completed_by?.full_name || 'N/A'}`}
          />
        );
      },
    },

    {
      title: 'STATUS',
      render: (value, record, index) => {
        return (
          <MyTag
            value={record?.status}
            onChange={(value) => {
              onUpdateFieldHandler(index, {
                status: value,
              });
            }}
            options={[
              {
                label: 'Completed',
                value: IncidentStatus.COMPLETE,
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
