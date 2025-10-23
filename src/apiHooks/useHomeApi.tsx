import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { HomeActions } from '@/store';
import { handleUnknownError } from '@/utils';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';
import { AsyncState, type ApiCallbackFunction } from '@/interfaces';

export default function useHomeApi() {
  const { postApi, getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { details, detailsState, list, listState } = useAppSelector(
    (state) => state.home
  );
  const { setAppLoading } = useAuthorization();

  const editHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const editId = payload?.id;
      let res: any;
      if (editId) {
        res = await putApi(ApiEndPoints.home.put_edit(editId), payload);
      } else {
        res = await postApi(ApiEndPoints.home.post_create, payload);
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

  const getListHander = async () => {
    try {
      dispatch(HomeActions.setListState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.home.get_list);
      dispatch(HomeActions.setList(res?.data));
      dispatch(HomeActions.setListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(HomeActions.setListState(AsyncState.ERROR));
    }
  };

  const getDetailsHandler = async (id: string) => {
    try {
      dispatch(HomeActions.setDetailsState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.home.get_details(id));
      dispatch(HomeActions.setDetails(res?.data));
      dispatch(HomeActions.setDetailsState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(HomeActions.setDetailsState(AsyncState.ERROR));
    }
  };

  return {
    list,
    listState,
    details,
    detailsState,
    getListHander,
    editHandler,
    getDetailsHandler,
  };
}
