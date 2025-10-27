import { useState } from 'react';
import type { TableProps } from 'antd';

import { useTaskApi } from '@/apiHooks';
import {
  EntityCard,
  ExpandableText,
  FavToggle,
  MoreOptionMenu,
  MyTable,
  MyTag,
} from '@/components';
import {
  AsyncState,
  SystemModule,
  type ITableColumns,
  type ITask,
} from '@/interfaces';
import {
  UserDesignationLabels,
  getNextStepIndex,
  getResidentNameWithTitle,
  getTaskStatusOptions,
} from '@/utils';
import AuditModal from '../audit/AuditModal';

export default function TaskTable({
  listState,
  selectedKeys,
  setSelectedKey,
  list,
  hideResidentDetails,
  pagination,
  onEditSuccessHandler,
}: {
  listState?: AsyncState;
  list: ITask[];
  selectedKeys: number[];
  setSelectedKey: (keys: number[]) => void;
  hideResidentDetails?: boolean;
  pagination?: TableProps['pagination'];
  onEditSuccessHandler?: () => void;
}) {
  const [mode, setMode] = useState<'version_history' | 'none'>('none');
  const { editHandler } = useTaskApi();
  const onUpdateFieldHandler = async (
    index: number,
    payload: Partial<ITask>
  ) => {
    const details = list[index];
    await editHandler(
      {
        id: details?.id,
        ...payload,
      },
      {
        onSuccess: async () => {
          typeof onEditSuccessHandler == 'function' && onEditSuccessHandler();
        },
      }
    );
  };
  const TableColum: ITableColumns<ITask>[] = [
    {
      title: 'Title',
      render: (value, record, index) => {
        return (
          <div className="flex items-center gap-2">
            <FavToggle
              isFav={record?.is_favourite}
              onChange={(status) => {
                onUpdateFieldHandler(index, {
                  is_favourite: status,
                });
              }}
            />
            <div>
              <span className="text-base font-medium">{record?.title}</span>
              <ExpandableText
                className="text-text-secondary"
                text={record?.description}
              />
            </div>
          </div>
        );
      },
    },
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
      title: 'Status',
      render: (value, record, index) => {
        return (
          <MyTag
            onChange={(value) => {
              onUpdateFieldHandler(index, {
                status: value,
              });
            }}
            value={record?.status}
            options={getTaskStatusOptions()}
          />
        );
      },
    },
    {
      title: 'Time',
      render: (value, record) => {
        return record?.time;
      },
    },
    {
      title: 'Assigned to',
      render: (value, record) => {
        return UserDesignationLabels[record?.assigned_to];
      },
    },
    {
      title: 'Actions',
      render: (value, record, index) => {
        return (
          <div className="flex items-center gap-2">
            <MoreOptionMenu
              menu={[
                {
                  label: 'Version History',
                  onClick: () => {
                    setSelectedKey([index]);
                    setMode('version_history');
                  },
                },
                {
                  label: record?.is_archive ? 'Unarchive' : 'Archive',
                  onClick: () => {
                    onUpdateFieldHandler(index, {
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
        pagination={pagination}
        columns={TableColum}
      />

      {selectedKeys?.length === 1 && mode == 'version_history' && (
        <AuditModal
          type={SystemModule.TASK}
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
          onClose={() => setMode('none')}
          id={list[selectedKeys[0]]?.id}
        />
      )}
    </>
  );
}
