import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router';

import {
  AppIcon,
  AsyncState,
  type ApiCallbackFunction,
  type INote,
  type INoteComment,
} from '@/interfaces';
import { PageLayout, MyButton, NoteComponent } from '@/components';
import { PageLinks } from '@/constants';
import { useNoteApi } from '@/apiHooks';
import { useAppDispatch } from '@/hooks';
import { NoteActions } from '@/store';

import _ from 'lodash';

export default function NotePage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const {
    list,
    listState,
    getListHander,
    editHandler,
    createCommentHandler,
    editCommentHandler,
  } = useNoteApi();

  useEffect(() => {
    getListHander();
  }, []);

  const handleUpsertNoteComment = async (
    payload: {
      comment: string;
      note_id: string;
      comment_id?: string;
    },
    cb: ApiCallbackFunction
  ) => {
    const updateComment = (comment: INoteComment) => {
      const idx = _.findIndex(list, { id: payload?.note_id });
      if (idx < 0) return;
      const tempList = [...(list || [])];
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
        const tempList = [...(list || [])];
        _.update(tempList, _.findIndex(tempList, { id: note_id }), res?.data);
        dispatch(NoteActions.setList(tempList));
        typeof cb?.onSuccess == 'function' && cb?.onSuccess(res);
      },
    });
  };

  return (
    <PageLayout
      title={{
        moduleName: 'Notes',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton
            onClick={() => navigate(PageLinks.NOTE.CREATE)}
            color="primary"
            iconType={AppIcon.ADD}
            size="middle"
            name=" Note"
          />
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        {listState === AsyncState.LOADING
          ? new Array(5).fill('').map((e, key) => {
              return (
                <NoteComponent isLoading renderContext="notes" key={key} />
              );
            })
          : list?.map((item) => (
              <NoteComponent
                onEdit={onNoteEdit}
                onComment={handleUpsertNoteComment}
                renderContext="notes"
                key={item?.id}
                note={item}
              />
            ))}
        <Outlet />
      </div>
    </PageLayout>
  );
}
