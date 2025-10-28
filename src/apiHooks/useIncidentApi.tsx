import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { IncidentActions } from '@/store';
import { handleUnknownError } from '@/utils';
import {
  AsyncState,
  type ApiCallbackFunction,
  type ListQuery,
} from '@/interfaces';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';

export default function useIncidentApi() {
  const { postApi, getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { list, listState, details, detailsState } = useAppSelector(
    (state) => state?.incident
  );

  const { setAppLoading } = useAuthorization();

  const editHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const isEdit = payload?.id;
      let res: any;
      if (isEdit) {
        res = await putApi(ApiEndPoints.incident.put_details(isEdit), payload);
      } else {
        res = await postApi(ApiEndPoints.incident.post_create, payload);
      }
      typeof cb?.onSuccess == 'function' && (await cb?.onSuccess(res));
    } catch (err) {
      const handledError = handleUnknownError(err);
      // toast.error(handledError?.message);
      typeof cb?.onError == 'function' &&
        (await cb?.onError(handledError?.message));
    } finally {
      setAppLoading(false);
    }
  };

  const getListHander = async (query?: Partial<ListQuery>) => {
    try {
      dispatch(IncidentActions.setListState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.incident.get_list, query);
      dispatch(IncidentActions.setList(res?.data));
      dispatch(IncidentActions.setListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(IncidentActions.setListState(AsyncState.ERROR));
    }
  };

  const getDetailsHander = async (id: string) => {
    try {
      dispatch(IncidentActions.setDetailsState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.incident.get_details(id));
      dispatch(IncidentActions.setDetails(res?.data));
      dispatch(IncidentActions.setDetailsState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(IncidentActions.setDetailsState(AsyncState.ERROR));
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
