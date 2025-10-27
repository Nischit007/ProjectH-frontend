import { useState } from 'react';

import { AsyncState, SystemModule, type INote } from '@/interfaces';
import { EmptyMessage, NoteComponent } from '@/components';

import AuditModal from '../audit/AuditModal';

export default function NoteList({
  listState,
  list,
  onEditSuccess,
  hideResidentDetails,
}: {
  listState?: AsyncState;
  list: INote[];
  hideResidentDetails?: boolean;
  onEditSuccess?: () => void;
}) {
  const [selectedId, setSelectedId] = useState('');
  const [mode, setMode] = useState<'none' | 'verision_history'>('none');

  return (
    <div className="flex flex-col gap-4">
      {listState === AsyncState.LOADING ? (
        new Array(5).fill('').map((e, key) => {
          return (
            <NoteComponent
              isLoading
              onSuccess={() => {}}
              renderContext={hideResidentDetails ? 'resident' : 'notes'}
              key={key}
            />
          );
        })
      ) : list?.length == 0 ? (
        <EmptyMessage />
      ) : (
        list?.map((item) => (
          <NoteComponent
            onVersionHistory={(id) => {
              setMode('verision_history');
              setSelectedId(id);
            }}
            onSuccess={() => {
              typeof onEditSuccess == 'function' && onEditSuccess();
            }}
            renderContext={hideResidentDetails ? 'resident' : 'notes'}
            key={item?.id}
            note={item}
          />
        ))
      )}
      {selectedId && mode == 'verision_history' && (
        <AuditModal
          id={selectedId}
          onClose={() => setMode('none')}
          type={SystemModule.NOTE}
        />
      )}
    </div>
  );
}
