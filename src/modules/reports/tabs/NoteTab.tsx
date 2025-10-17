import { useEffect, useMemo } from 'react';

import { useNoteApi } from '@/apiHooks';
import {
  AsyncState,
  type GroupDataByResident,
  type INote,
  type ReportFilterInterface,
} from '@/interfaces';
import { convertFilterToListQuery, groupDataByResident } from '@/utils';
import { NoteList } from '@/contents/notes';
import { ReportResidentDetails } from '@/components';

export default function NoteTab({ query }: { query?: ReportFilterInterface }) {
  const { list, listState, getListHander } = useNoteApi();
  const fetchDataHandler = () => {
    getListHander(convertFilterToListQuery(query));
  };
  useEffect(() => {
    fetchDataHandler();
  }, [query]);

  const groupData = useMemo(() => {
    return groupDataByResident<INote>(list);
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
  groupData: GroupDataByResident<INote>;
}) => {
  return (
    <div className="flex flex-col gap-2 rounded-lg bg-white p-4">
      <ReportResidentDetails resident={groupData?.resident} />
      <NoteList list={groupData?.data} hideResidentDetails />
    </div>
  );
};
