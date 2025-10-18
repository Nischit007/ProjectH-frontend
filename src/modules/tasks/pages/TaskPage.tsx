import { useEffect, useState } from 'react';

import { FilterComponent, PageLayout } from '@/components';
import { useTaskApi } from '@/apiHooks';
import { EditTaskForm, TaskTable } from '@/contents/task';
import type { FilterInterface } from '@/interfaces';
import { convertFilterToListQuery } from '@/utils';

export default function TaskPage() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const { list, listState, getListHander } = useTaskApi();

  const fetchHandler = (query?: FilterInterface) => {
    getListHander(convertFilterToListQuery(query));
  };

  useEffect(() => {
    fetchHandler();
  }, []);

  return (
    <PageLayout
      title={{
        moduleName: 'Tasks',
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
          <EditTaskForm onSuccessHandler={() => fetchHandler()} />
        </div>
      }
    >
      <div className="h-full overflow-scroll rounded-lg bg-white p-4">
        <TaskTable
          list={list}
          selectedKeys={selectedKeys}
          setSelectedKey={(keys) => setSelectedKey(keys)}
          listState={listState}
        />
      </div>
    </PageLayout>
  );
}
