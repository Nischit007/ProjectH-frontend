import { useEffect, useState } from 'react';

import {
  ArchiveComponent,
  FilterComponent,
  MyButton,
  PageLayout,
} from '@/components';
import { useTaskApi } from '@/apiHooks';
import { EditTaskForm, TaskTable } from '@/contents/task';
import { AppIcon } from '@/interfaces';
import { convertFilterToListQuery } from '@/utils';
import { exportTaskToExcel } from '@/utils/excel';
import { useAuthorization, useFilterContext } from '@/hooks';

export default function TaskPage() {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);
  const { list, listState, getListHander } = useTaskApi();
  const { filter } = useFilterContext();
  const { currentHome } = useAuthorization();
  const fetchHandler = () => {
    getListHander(convertFilterToListQuery(filter));
  };

  useEffect(() => {
    fetchHandler();
  }, [filter, currentHome]);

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
            filters={{
              dateRange: true,
              residents: true,
              room_no: true,
              floors: true,
            }}
          />
          {list?.length > 0 && (
            <MyButton
              onClick={() => exportTaskToExcel(list)}
              name="Export to XLSX"
              color="primary"
              iconType={AppIcon.EXCEL}
              variant="outlined"
              size="middle"
            />
          )}
          <EditTaskForm onSuccessHandler={() => fetchHandler()} />
          <ArchiveComponent />
        </div>
      }
    >
      <div className="h-full overflow-scroll rounded-lg bg-white p-4">
        <TaskTable
          list={list}
          selectedKeys={selectedKeys}
          setSelectedKey={(keys) => setSelectedKey(keys)}
          listState={listState}
          onEditSuccessHandler={fetchHandler}
          pagination={{
            pageSize: 8,
          }}
        />
      </div>
    </PageLayout>
  );
}
