import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router';

import { PageLinks } from '@/constants';
import { tasks } from '@/utils/mock/taskData';
import { PageLayout } from '@/components/layouts';
import {
  DateFormatter,
  EntityCard,
  ExpandableText,
  MoreOptionMenu,
  MyButton,
  MyTable,
  MyTag,
} from '@/components';
import {
  AppIcon,
  type ITableColumns,
  Colors,
  type ITask,
  TaskStatus,
} from '@/interfaces';
import { getIconsHandler } from '@/utils';

export default function TaskPage() {
  const [selectedKeys, setSelectedKey] = useState<React.Key[]>([]);
  const navigate = useNavigate();
  const StarOutlineIcon = getIconsHandler(AppIcon.STAR_OUTLINE);
  const StarIcon = getIconsHandler(AppIcon.STAR_FILL);

  const TableColum: ITableColumns<ITask>[] = [
    {
      title: 'Title',
      render: (value, record) => {
        return (
          <div className="flex items-center gap-2">
            <div className="cursor-pointer text-xl">
              {record?.is_favourite ? (
                <StarIcon className="text-orange-300" />
              ) : (
                <StarOutlineIcon className="text-gray-300" />
              )}
            </div>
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
            description={record?.resident?.room}
            fullName={record?.resident?.full_name}
            profile={record?.resident?.photo}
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
            options={[
              {
                label: 'InProgress',
                value: TaskStatus.INPROGRESS,
                color: Colors.PURPLE,
              },
              {
                label: 'Upcoming',
                value: TaskStatus.UPCOMING,
                color: Colors.AMBER,
              },
              {
                label: 'Overdew',
                value: TaskStatus.OVERDEW,
                color: Colors.YELLOW,
              },
            ]}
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
      <div className="h-full rounded-lg bg-white p-4">
        <MyTable
          rowSelection={{
            onChange: (keys) => {
              setSelectedKey(keys);
            },
            selectedRowKeys: selectedKeys,
          }}
          data={tasks}
          columns={TableColum}
        />
        <Outlet />
      </div>
    </PageLayout>
  );
}
