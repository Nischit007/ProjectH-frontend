import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { UserActions } from '@/store';
import { handleUnknownError } from '@/utils';
import { useAppDispatch, useAuthorization } from '@/hooks';
import { AsyncState, type ApiCallbackFunction } from '@/interfaces';

export default function useUserApi() {
  const { postApi, getApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { setAppLoading } = useAuthorization();

  const createHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const res: any = await postApi(ApiEndPoints.user.post_create, payload);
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
      dispatch(UserActions.setListState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.user.get_list);
      dispatch(UserActions.setList(res?.data));
      dispatch(UserActions.setListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(UserActions.setListState(AsyncState.ERROR));
    }
  };

  const manageUserHomeHandler = async (
    payload: any,
    cb?: ApiCallbackFunction
  ) => {
    try {
      setAppLoading(true);
      const res: any = await postApi(
        ApiEndPoints.user.post_assignHome,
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
  return {
    getListHander,
    createHandler,
    manageUserHomeHandler,
  };
}
