import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { ResidentActions } from '@/store';
import { handleUnknownError } from '@/utils';
import { AsyncState, type ApiCallbackFunction } from '@/interfaces';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';

export default function useResidentApi() {
  const { postApi, getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { list, listState, details, detailsState } = useAppSelector(
    (state) => state?.resident
  );

  const { tenantId, setAppLoading } = useAuthorization();

  const createHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const res: any = await postApi(
        ApiEndPoints.resident.post_create + `?tenant_id=${tenantId}`,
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
      setAppLoading(true);
      const res: any = await putApi(
        ApiEndPoints.resident.put_details(id),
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
    } finally {
      setAppLoading(false);
    }
  };

  const getListHander = async () => {
    try {
      dispatch(ResidentActions.setListState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.resident.get_list(tenantId));
      dispatch(ResidentActions.setList(res?.data));
      dispatch(ResidentActions.setListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(ResidentActions.setListState(AsyncState.ERROR));
    }
  };

  const getDetailsHander = async (id: string) => {
    try {
      dispatch(ResidentActions.setDetailsState(AsyncState.LOADING));
      const res = await getApi(
        ApiEndPoints.resident.get_details(id) + `?tenant_id=${tenantId}`
      );
      dispatch(ResidentActions.setDetails(res?.data));
      dispatch(ResidentActions.setDetailsState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(ResidentActions.setDetailsState(AsyncState.ERROR));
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
  };
}
