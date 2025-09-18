import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { TenantActions } from '@/store';
import { handleUnknownError } from '@/utils';
import { useAppDispatch, useAuthorization } from '@/hooks';
import { AsyncState, type ApiCallbackFunction } from '@/interfaces';

export default function useTenantApi() {
  const { postApi, getApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { setAppLoading } = useAuthorization();

  const createHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const res: any = await postApi(ApiEndPoints.tenant.post_create, payload);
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

  return {
    getListHander,
    createHandler,
  };
}
