import { useEffect, useMemo } from 'react';

import { useNoteApi } from '@/apiHooks';
import { AsyncState, type INote } from '@/interfaces';
import NoteList from '@/contents/notes/NoteList';

import { ResidentDetails } from '../components';
import type { FilterInterface } from '../interface';
import { groupDataByResident, type GroupDataByResident } from '../helpers';

export default function NoteTab({ query }: { query?: FilterInterface }) {
  const { list, listState, getListHander } = useNoteApi();
  const fetchDataHandler = () => {
    getListHander();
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
      <ResidentDetails resident={groupData?.resident} />
      <NoteList list={groupData?.data} hideResidentDetails />
    </div>
  );
};
