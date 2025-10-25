import { useEffect, useMemo, useState } from 'react';

import {
  AsyncState,
  type GroupDataByResident,
  type ITask,
  type FilterInterface,
  AppIcon,
} from '@/interfaces';
import { useTaskApi } from '@/apiHooks';
import { TaskTable } from '@/contents/task';
import { convertFilterToListQuery, groupDataByResident } from '@/utils';
import { MyButton, ReportResidentDetails } from '@/components';
import { exportTaskToExcel } from '@/utils/excel/exportTask';

export default function TaskTab({ query }: { query?: FilterInterface }) {
  const { list, listState, getListHander } = useTaskApi();
  const fetchDataHandler = () => {
    getListHander(convertFilterToListQuery(query));
  };
  useEffect(() => {
    fetchDataHandler();
  }, [query]);

  const groupData = useMemo(() => {
    return groupDataByResident<ITask>(list);
  }, [list]);

  if (listState === AsyncState.LOADING) {
    return <div className="text-center text-sm">Loading...</div>;
  }

  return (
    <div className="hide-scrollbar flex flex-col gap-4 overflow-scroll">
      {groupData?.map((e, key) => {
        return (
          <GroupedComponent
            key={key}
            fetchDataHandler={fetchDataHandler}
            groupData={e}
          />
        );
      })}
    </div>
  );
}

const GroupedComponent = ({
  groupData,
}: {
  fetchDataHandler: () => void;
  groupData: GroupDataByResident<ITask>;
}) => {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);

  return (
    <div className="flex flex-col gap-2 rounded-lg bg-white p-4">
      <ReportResidentDetails resident={groupData?.resident} />
      <div className="flex justify-end">
        {groupData?.data?.length > 0 && (
          <MyButton
            onClick={() => exportTaskToExcel(groupData?.data)}
            name="Export to XLSX"
            color="primary"
            iconType={AppIcon.EXCEL}
            variant="outlined"
            size="middle"
          />
        )}
      </div>

      <TaskTable
        pagination={{
          pageSize: 5,
        }}
        list={groupData?.data}
        hideResidentDetails
        selectedKeys={selectedKeys}
        setSelectedKey={(keys) => setSelectedKey(keys)}
      />
    </div>
  );
};
