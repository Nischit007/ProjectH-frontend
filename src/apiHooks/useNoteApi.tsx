import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { NoteActions } from '@/store';
import { handleUnknownError } from '@/utils';
import {
  AsyncState,
  type ApiCallbackFunction,
  type ListQuery,
} from '@/interfaces';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';

export default function useNoteApi() {
  const { postApi, getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { list, listState, details, detailsState } = useAppSelector(
    (state) => state?.note
  );

  const { setAppLoading } = useAuthorization();

  const createHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const res: any = await postApi(ApiEndPoints.note.post_create, payload);
      const isSuccess = res?.status;
      if (!isSuccess) {
        throw res?.message;
      }
      typeof cb?.onSuccess == 'function' && (await cb?.onSuccess(res));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      typeof cb?.onError == 'function' &&
        (await cb?.onError(handledError?.message));
    } finally {
      setAppLoading(false);
    }
  };

  const editHandler = async (
    id: string,
    payload: any,
    cb?: ApiCallbackFunction
  ) => {
    try {
      const res: any = await putApi(ApiEndPoints.note.put_details(id), payload);
      const isSuccess = res?.status;
      if (!isSuccess) {
        throw res?.message;
      }
      typeof cb?.onSuccess == 'function' && (await cb?.onSuccess(res));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      typeof cb?.onError == 'function' &&
        (await cb?.onError(handledError?.message));
    }
  };

  const getListHander = async (query?: Partial<ListQuery>) => {
    try {
      dispatch(NoteActions.setListState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.note.get_list, query);
      dispatch(NoteActions.setList(res?.data));
      dispatch(NoteActions.setListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(NoteActions.setListState(AsyncState.ERROR));
    }
  };

  const getDetailsHander = async (id: string) => {
    try {
      dispatch(NoteActions.setDetailsState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.note.get_details(id));
      dispatch(NoteActions.setDetails(res?.data));
      dispatch(NoteActions.setDetailsState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(NoteActions.setDetailsState(AsyncState.ERROR));
    }
  };

  const createCommentHandler = async (
    note: string,
    payload: any,
    cb?: ApiCallbackFunction
  ) => {
    try {
      const res: any = await postApi(
        ApiEndPoints.note.post_comment(note),
        payload
      );
      const isSuccess = res?.status;
      if (!isSuccess) {
        throw res?.message;
      }
      typeof cb?.onSuccess == 'function' && (await cb?.onSuccess(res));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      typeof cb?.onError == 'function' &&
        (await cb?.onError(handledError?.message));
    }
  };

  const editCommentHandler = async (
    id: string,
    payload: any,
    cb?: ApiCallbackFunction
  ) => {
    try {
      const res: any = await putApi(ApiEndPoints.note.put_comment(id), payload);
      const isSuccess = res?.status;
      if (!isSuccess) {
        throw res?.message;
      }
      typeof cb?.onSuccess == 'function' && (await cb?.onSuccess(res));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      typeof cb?.onError == 'function' &&
        (await cb?.onError(handledError?.message));
    }
  };

  return {
    list,
    details,
    listState,
    detailsState,
    getListHander,
    getDetailsHander,
    createHandler,
    editHandler,
    createCommentHandler,
    editCommentHandler,
  };
}
