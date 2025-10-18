import {
  AsyncState,
  SystemModule,
  type ApiCallbackFunction,
  type INote,
  type INoteComment,
} from '@/interfaces';
import { NoteComponent } from '@/components';
import { useNoteApi } from '@/apiHooks';
import { useAppDispatch } from '@/hooks';
import { NoteActions } from '@/store';

import _ from 'lodash';
import { useState } from 'react';
import AuditModal from '../audit/AuditModal';

export default function NoteList({
  listState,
  list,
  hideResidentDetails,
}: {
  listState?: AsyncState;
  list: INote[];
  hideResidentDetails?: boolean;
}) {
  const [selectedId, setSelectedId] = useState('');
  const [mode, setMode] = useState<'none' | 'verision_history'>('none');
  const dispatch = useAppDispatch();
  const {
    editHandler,
    createCommentHandler,
    editCommentHandler,
    list: allData,
  } = useNoteApi();

  const onComment = async (
    payload: {
      comment: string;
      note_id: string;
      comment_id?: string;
    },
    cb: ApiCallbackFunction
  ) => {
    const updateComment = (comment: INoteComment) => {
      const idx = _.findIndex(allData, { id: payload?.note_id });
      if (idx < 0) return;
      const tempList = [...(allData || [])];
      // update or add new comment
      _.update(tempList, idx, (item: INote) => {
        const tempComments = [...(item?.note_comments || [])];
        if (payload?.comment_id) {
          _.update(
            tempComments,
            _.findIndex(tempComments, { id: payload?.comment_id }),
            () => {
              return comment;
            }
          );
        } else {
          tempComments.push(comment);
        }
        return {
          ...item,
          note_comments: tempComments,
        };
      });
      dispatch(NoteActions.setList(tempList));
    };

    const apiCaller = payload?.comment_id
      ? editCommentHandler
      : createCommentHandler;

    await apiCaller(
      payload?.comment_id || payload?.note_id,
      {
        comment: payload?.comment,
      },
      {
        onSuccess: async (res) => {
          updateComment(res?.data);
          typeof cb?.onSuccess === 'function' && (await cb.onSuccess(res));
        },
      }
    );
  };

  const onNoteEdit = async (
    note_id: string,
    payload: any,
    cb?: ApiCallbackFunction
  ) => {
    await editHandler(note_id, payload, {
      onSuccess: async (res) => {
        const tempList = [...(allData || [])];
        _.update(tempList, _.findIndex(tempList, { id: note_id }), res?.data);
        dispatch(NoteActions.setList(tempList));
        typeof cb?.onSuccess == 'function' && cb?.onSuccess(res);
      },
    });
  };

  return (
    <div className="flex flex-col gap-4">
      {listState === AsyncState.LOADING
        ? new Array(5).fill('').map((e, key) => {
            return (
              <NoteComponent
                isLoading
                renderContext={hideResidentDetails ? 'resident' : 'notes'}
                key={key}
              />
            );
          })
        : list?.map((item) => (
            <NoteComponent
              onVersionHistory={(id) => {
                setMode('verision_history');
                setSelectedId(id);
              }}
              onEdit={onNoteEdit}
              onComment={onComment}
              renderContext={hideResidentDetails ? 'resident' : 'notes'}
              key={item?.id}
              note={item}
            />
          ))}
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
