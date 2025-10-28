import { useEffect } from 'react';
import { useParams, type Params } from 'react-router';

import { useNoteApi } from '@/apiHooks';
import { EditNoteForm, NoteList } from '@/contents/notes';

export default function NoteTab() {
  const { id } = useParams<Params>();

  const { list, listState, getListHander } = useNoteApi();
  const onFetchHandler = () => {
    getListHander({
      resident_id: id,
    });
  };
  useEffect(() => {
    onFetchHandler();
  }, [id]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-end">
        <EditNoteForm
          residentDetails={{
            id: id,
          }}
          onSuccessHandler={onFetchHandler}
        />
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
