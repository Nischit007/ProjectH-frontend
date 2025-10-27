import { useEffect, useMemo, useState } from 'react';

import { useFormApi } from '@/apiHooks';
import { FormList } from '@/contents/form';
import {
  AsyncState,
  type Form,
  type GroupDataByResident,
  type FilterInterface,
} from '@/interfaces';
import { convertFilterToListQuery, groupDataByResident } from '@/utils';

import { ReportResidentDetails } from '@/components';

export default function FormTab({ query }: { query?: FilterInterface }) {
  const { list, listState, getListHander } = useFormApi();
  const fetchDataHandler = () => {
    getListHander(convertFilterToListQuery(query));
  };
  useEffect(() => {
    fetchDataHandler();
  }, [query]);

  const groupData = useMemo(() => {
    return groupDataByResident<Form<any>>(list);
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
  fetchDataHandler,
}: {
  fetchDataHandler: () => void;
  groupData: GroupDataByResident<Form<any>>;
}) => {
  const [selectedKeys, setSelectedKeys] = useState<number[]>([]);
  return (
    <div className="flex flex-col gap-2 rounded-lg bg-white p-4">
      <ReportResidentDetails resident={groupData?.resident} />
      <FormList
        onSuccess={() => fetchDataHandler()}
        selectedKeys={selectedKeys}
        setSelectedKey={(keys) => setSelectedKeys(keys)}
        resident={groupData?.resident}
        list={groupData?.data}
      />
    </div>
  );
};
