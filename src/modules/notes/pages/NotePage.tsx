import { useEffect } from 'react';

import {
  ArchiveComponent,
  FilterComponent,
  MyButton,
  PageLayout,
} from '@/components';
import { useNoteApi } from '@/apiHooks';

import { EditNoteForm, NoteList } from '@/contents/notes';
import { AppIcon } from '@/interfaces';
import { convertFilterToListQuery } from '@/utils';
import { exportNoteToExcel } from '@/utils/excel';
import { useAuthorization, useFilterContext } from '@/hooks';

export default function NotePage() {
  const { list, listState, getListHander } = useNoteApi();
  const { currentHome } = useAuthorization();
  const { filter } = useFilterContext();

  const fetchHandler = () => {
    getListHander(convertFilterToListQuery(filter));
  };

  useEffect(() => {
    fetchHandler();
  }, [currentHome, filter]);

  return (
    <PageLayout
      title={{
        moduleName: 'Notes',
        pageName: 'List',
      }}
      rightChildren={
        <div className="flex items-end gap-2">
          <FilterComponent
            config={{
              hideLabel: true,
            }}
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
          <EditNoteForm onSuccessHandler={() => fetchHandler()} />
          <ArchiveComponent />
        </div>
      }
    >
      <NoteList
        list={list}
        onEditSuccess={() => fetchHandler()}
        listState={listState}
      />
    </PageLayout>
  );
}
