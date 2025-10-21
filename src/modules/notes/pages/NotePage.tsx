import { useEffect } from 'react';

import { FilterComponent, MyButton, PageLayout } from '@/components';
import { useNoteApi } from '@/apiHooks';

import { EditNoteForm, NoteList } from '@/contents/notes';
import { AppIcon, type FilterInterface } from '@/interfaces';
import { convertFilterToListQuery } from '@/utils';
import { exportNoteToExcel } from '@/utils/excel';

export default function NotePage() {
  const { list, listState, getListHander } = useNoteApi();

  const fetchHandler = (query?: FilterInterface) => {
    getListHander(convertFilterToListQuery(query));
  };

  useEffect(() => {
    fetchHandler();
  }, []);

  return (
    <PageLayout
      title={{
        moduleName: 'Notes',
        pageName: 'List',
      }}
      rightChildren={
        <div className="flex items-center gap-2">
          <FilterComponent
            config={{
              hideLabel: true,
            }}
            onSubmit={(values) => fetchHandler(values)}
            filters={{
              dateRange: true,
              residents: true,
              room_no: true,
              floors: true,
            }}
          />
          {list?.length > 0 && (
            <MyButton
              onClick={() => exportNoteToExcel(list)}
              name="Export to XLSX"
              color="primary"
              iconType={AppIcon.EXCEL}
              variant="outlined"
              size="middle"
            />
          )}
          <EditNoteForm />
        </div>
      }
    >
      <NoteList list={list} listState={listState} />
    </PageLayout>
  );
}
