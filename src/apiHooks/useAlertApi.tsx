import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { ResidentActions } from '@/store';
import { handleUnknownError } from '@/utils';
import { AsyncState, type ApiCallbackFunction } from '@/interfaces';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';

export default function useAlertApi() {
  const { getApi, patchApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { setAppLoading } = useAuthorization();
  const {
    alert: { list, listState },
  } = useAppSelector((state) => state?.resident);

  const resolveAlertHandler = async (
    payload: any,
    cb?: ApiCallbackFunction
  ) => {
    try {
      setAppLoading(true);
      const res: any = await patchApi(
        ApiEndPoints.alert.patch_update(payload?.id),
        payload
      );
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
  const getListHandler = async (resident: string, cb?: ApiCallbackFunction) => {
    try {
      dispatch(ResidentActions.setAlertState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.alert.get_list(resident));
      dispatch(ResidentActions.setAlertList(res?.data));

      dispatch(ResidentActions.setAlertState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      typeof cb?.onError == 'function' &&
        (await cb?.onError(handledError?.message));
      dispatch(ResidentActions.setAlertState(AsyncState.ERROR));
    }
  };

  return {
    getListHandler,
    resolveAlertHandler,
    list,
    listState,
  };
}
