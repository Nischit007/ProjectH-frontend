import { useEffect } from 'react';
import { useParams, type Params } from 'react-router';

import { useNoteApi } from '@/apiHooks';
import { EditNoteForm, NoteList } from '@/contents/notes';
import { ArchiveComponent } from '@/components';
import { useFilterContext } from '@/hooks';

export default function NoteTab() {
  const { id } = useParams<Params>();
  const { filter } = useFilterContext();

  const { list, listState, getListHander } = useNoteApi();
  const onFetchHandler = () => {
    getListHander({
      resident_id: id,
      is_archive: filter?.is_archive,
    });
  };
  useEffect(() => {
    onFetchHandler();
  }, [id, filter]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-end gap-2">
        <EditNoteForm
          residentDetails={{
            id: id,
          }}
          onSuccessHandler={onFetchHandler}
        />
        <ArchiveComponent />
      </div>

      <NoteList
        hideResidentDetails
        onEditSuccess={() => onFetchHandler()}
        list={list}
        listState={listState}
      />
    </div>
  );
}
