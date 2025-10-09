import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import {
  PageLayout,
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
  FavToggle,
} from '@/components';
import {
  AppIcon,
  AsyncState,
  type ITableColumns,
  type ITask,
} from '@/interfaces';
import { getResidentNameWithTitle, getTaskStatusOptions } from '@/utils';
import { useTaskApi } from '@/apiHooks';
import { useAppDispatch } from '@/hooks';
import { TaskActions } from '@/store';

export default function TaskPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { list, listState, getListHander, editHandler } = useTaskApi();

  useEffect(() => {
    getListHander();
  }, []);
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
        onSuccess: async (res) => {
          const tempState = [...list];
          tempState[index] = {
            ...tempState[index],
            ...res?.data,
          };
          dispatch(TaskActions.setList(tempState));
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
                text={record?.description + record?.description}
              />
            </div>
          </div>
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
        return <DateFormatter showTime date={record?.created_at} />;
      },
    },
    {
      title: 'Assigned to',
      render: (value, record) => {
        return record?.assigned_to;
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
        moduleName: 'Tasks',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton
            onClick={() => navigate(PageLinks.TASK.CREATE)}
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
          isLoading={listState == AsyncState.LOADING}
          data={list}
          columns={TableColum}
        />
        <Outlet />
      </div>
    </PageLayout>
  );
}
