import { useEffect, useMemo, useState } from 'react';

import { AsyncState, type ITask } from '@/interfaces';
import { useTaskApi } from '@/apiHooks';
import { TaskTable } from '@/contents/task';

import { ResidentDetails } from '../components';
import type { FilterInterface } from '../interface';
import { groupDataByResident, type GroupDataByResident } from '../helpers';

export default function TaskTab({ query }: { query?: FilterInterface }) {
  const { list, listState, getListHander } = useTaskApi();
  const fetchDataHandler = () => {
    getListHander();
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
      <ResidentDetails resident={groupData?.resident} />
      <TaskTable
        list={groupData?.data}
        hideResidentDetails
        selectedKeys={selectedKeys}
        setSelectedKey={(keys) => setSelectedKey(keys)}
      />
    </div>
  );
};
