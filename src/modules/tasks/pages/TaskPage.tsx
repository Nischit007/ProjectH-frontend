import { useEffect, useState } from 'react';

import { PageLayout } from '@/components';
import { useTaskApi } from '@/apiHooks';
import { EditTaskForm, TaskTable } from '@/contents/task';

export default function TaskPage() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const { list, listState, getListHander } = useTaskApi();

  const fetchHandler = () => {
    getListHander({});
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
        <div>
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
