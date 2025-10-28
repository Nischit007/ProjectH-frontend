import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { TenantActions } from '@/store';
import { handleUnknownError } from '@/utils';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';
import { AsyncState, type ApiCallbackFunction } from '@/interfaces';

export default function useTenantApi() {
  const { list, listState, details, detailsState } = useAppSelector(
    (state) => state.tenant
  );
  const { postApi, getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { setAppLoading } = useAuthorization();

  const editHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const isEdit = payload?.id;
      const res: any = isEdit
        ? await putApi(ApiEndPoints.tenant.put_details(isEdit), payload)
        : await postApi(ApiEndPoints.tenant.post_create, payload);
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
      dispatch(TenantActions.setListState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.tenant.get_list);
      dispatch(TenantActions.setList(res?.data));
      dispatch(TenantActions.setListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(TenantActions.setListState(AsyncState.ERROR));
    }
  };

  const getDetailsHandler = async (id: string) => {
    try {
      dispatch(TenantActions.setDetailsState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.tenant.get_details(id));
      dispatch(TenantActions.setDetails(res?.data));
      dispatch(TenantActions.setDetailsState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(TenantActions.setDetailsState(AsyncState.ERROR));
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
