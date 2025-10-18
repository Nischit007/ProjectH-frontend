import { useEffect } from 'react';

import { FilterComponent, PageLayout } from '@/components';
import { useNoteApi } from '@/apiHooks';

import { EditNoteForm, NoteList } from '@/contents/notes';
import type { FilterInterface } from '@/interfaces';
import { convertFilterToListQuery } from '@/utils';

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
          <EditNoteForm />
        </div>
      }
    >
      <NoteList list={list} listState={listState} />
    </PageLayout>
  );
}
