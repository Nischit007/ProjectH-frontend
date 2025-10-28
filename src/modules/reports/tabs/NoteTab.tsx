import { useEffect, useMemo } from 'react';

import { useNoteApi } from '@/apiHooks';
import {
  AsyncState,
  type GroupDataByResident,
  type INote,
  type FilterInterface,
  AppIcon,
} from '@/interfaces';
import { convertFilterToListQuery, groupDataByResident } from '@/utils';
import { NoteList } from '@/contents/notes';
import { MyButton, ReportLoader, ReportResidentDetails } from '@/components';
import { exportNoteToExcel } from '@/utils/excel/exportNote';

export default function NoteTab({
  query,
}: {
  query?: Partial<FilterInterface>;
}) {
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

  return (
    <div className="hide-scrollbar flex flex-col gap-4 overflow-scroll">
      <ReportLoader list={list} loadingState={listState} />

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
  groupData: GroupDataByResident<INote>;
}) => {
  return (
    <div className="flex flex-col gap-2 rounded-lg bg-white p-4">
      <ReportResidentDetails resident={groupData?.resident} />
      <div className="flex justify-end">
        {groupData?.data?.length > 0 && (
          <MyButton
            onClick={() => exportNoteToExcel(groupData?.data)}
            name="Export to XLSX"
            color="primary"
            iconType={AppIcon.EXCEL}
            variant="outlined"
            size="middle"
          />
        )}
      </div>
      <NoteList
        onEditSuccess={fetchDataHandler}
        list={groupData?.data}
        hideResidentDetails
      />
    </div>
  );
};
