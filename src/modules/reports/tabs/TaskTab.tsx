import { useEffect, useMemo, useState } from 'react';

import {
  AsyncState,
  type GroupDataByResident,
  type ITask,
  type ReportFilterInterface,
} from '@/interfaces';
import { useTaskApi } from '@/apiHooks';
import { TaskTable } from '@/contents/task';
import { convertFilterToListQuery, groupDataByResident } from '@/utils';
import { ReportResidentDetails } from '@/components';

export default function TaskTab({ query }: { query?: ReportFilterInterface }) {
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
      <TaskTable
        list={groupData?.data}
        hideResidentDetails
        selectedKeys={selectedKeys}
        setSelectedKey={(keys) => setSelectedKey(keys)}
      />
    </div>
  );
};
