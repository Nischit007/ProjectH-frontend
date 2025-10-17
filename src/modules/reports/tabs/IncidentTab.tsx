import { useIncidentApi } from '@/apiHooks';
import { IncidentTable } from '@/contents/incident';
import { useEffect, useMemo, useState } from 'react';
import {
  AsyncState,
  type GroupDataByResident,
  type Incident,
  type ReportFilterInterface,
} from '@/interfaces';
import { convertFilterToListQuery, groupDataByResident } from '@/utils';

import { ReportResidentDetails } from '@/components';

export default function IncidentTab({
  query,
}: {
  query?: ReportFilterInterface;
}) {
  const { list, listState, getListHander } = useIncidentApi();
  const fetchDataHandler = () => {
    getListHander(convertFilterToListQuery(query));
  };
  useEffect(() => {
    fetchDataHandler();
  }, [query]);

  const groupData = useMemo(() => {
    return groupDataByResident<Incident>(list);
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
  fetchDataHandler,
  groupData,
}: {
  fetchDataHandler: () => void;
  groupData: GroupDataByResident<Incident>;
}) => {
  const [selectedKeys, setSelectedKey] = useState<number[]>([]);

  return (
    <div className="flex flex-col gap-2 rounded-lg bg-white p-4">
      <ReportResidentDetails resident={groupData?.resident} />
      <IncidentTable
        list={groupData?.data}
        hideResidentDetails
        selectedKeys={selectedKeys}
        onEditSuccess={fetchDataHandler}
        setSelectedKey={(keys) => setSelectedKey(keys)}
      />
    </div>
  );
};
