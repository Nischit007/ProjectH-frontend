import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { DocumentActions } from '@/store';
import { handleUnknownError } from '@/utils';
import {
  AsyncState,
  type ApiCallbackFunction,
  type ListQuery,
} from '@/interfaces';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';

export default function useDocumentApi() {
  const { postApi, getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { list, listState, details, detailsState } = useAppSelector(
    (state) => state?.document
  );

  const { setAppLoading } = useAuthorization();

  const editHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const isEdit = payload?.id;
      let res: any;
      if (isEdit) {
        res = await putApi(ApiEndPoints.document.put_details(isEdit), payload);
      } else {
        res = await postApi(ApiEndPoints.document.post_create, payload);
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

  const getListHander = async (query?: ListQuery) => {
    try {
      dispatch(DocumentActions.setListState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.document.get_list, query);
      dispatch(DocumentActions.setList(res?.data));
      dispatch(DocumentActions.setListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(DocumentActions.setListState(AsyncState.ERROR));
    }
  };

  const getDetailsHander = async (id: string) => {
    try {
      dispatch(DocumentActions.setDetailsState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.document.get_details(id));
      dispatch(DocumentActions.setDetails(res?.data));
      dispatch(DocumentActions.setDetailsState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(DocumentActions.setDetailsState(AsyncState.ERROR));
    }
  };

  return {
    list,
    details,
    listState,
    detailsState,
    getListHander,
    getDetailsHander,
    editHandler,
  };
}
