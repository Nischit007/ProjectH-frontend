import { useIncidentApi } from '@/apiHooks';
import { IncidentTable } from '@/contents/incident';
import { useEffect, useMemo, useState } from 'react';
import {
  AsyncState,
  type GroupDataByResident,
  type Incident,
  type FilterInterface,
  AppIcon,
} from '@/interfaces';
import { convertFilterToListQuery, groupDataByResident } from '@/utils';

import { MyButton, ReportResidentDetails } from '@/components';
import { exportIncidentToExcel } from '@/utils/excel/exportIncident';

export default function IncidentTab({ query }: { query?: FilterInterface }) {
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
      <div className="flex justify-end">
        {groupData?.data?.length > 0 && (
          <MyButton
            onClick={() => exportIncidentToExcel(groupData?.data)}
            name="Export to XLSX"
            color="primary"
            iconType={AppIcon.EXCEL}
            variant="outlined"
            size="middle"
          />
        )}
      </div>
      <IncidentTable
        pagination={{
          pageSize: 5,
        }}
        list={groupData?.data}
        hideResidentDetails
        selectedKeys={selectedKeys}
        onEditSuccess={fetchDataHandler}
        setSelectedKey={(keys) => setSelectedKey(keys)}
      />
    </div>
  );
};
