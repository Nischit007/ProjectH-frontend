import { useEffect } from 'react';

import { PageLayout } from '@/components';
import { useNoteApi } from '@/apiHooks';

import { EditNoteForm, NoteList } from '@/contents/notes';

export default function NotePage() {
  const { list, listState, getListHander } = useNoteApi();

  useEffect(() => {
    getListHander();
  }, []);

  return (
    <PageLayout
      title={{
        moduleName: 'Notes',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <EditNoteForm />
        </div>
      }
    >
      <NoteList list={list} listState={listState} />
    </PageLayout>
  );
}
