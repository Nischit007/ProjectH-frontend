import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { ResidentActions } from '@/store';
import { handleUnknownError } from '@/utils';
import {
  AsyncState,
  type ApiCallbackFunction,
  type ListQuery,
} from '@/interfaces';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';

export default function useResidentHandoverApi() {
  const { postApi, getApi } = ApiClient();
  const dispatch = useAppDispatch();
  const {
    handover: { list, listState, current, currentState },
  } = useAppSelector((state) => state?.resident);

  const { setAppLoading } = useAuthorization();

  const createHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const res: any = await postApi(
        ApiEndPoints.handover.post_create,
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

  const getListHander = async (query: Partial<ListQuery>) => {
    try {
      dispatch(ResidentActions.setHandoverListState(AsyncState.LOADING));
      const res = await getApi(
        ApiEndPoints.handover.get_list(query?.resident_id as string),
        query
      );
      dispatch(ResidentActions.setHandoverList(res?.data));
      dispatch(ResidentActions.setHandoverListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(ResidentActions.setHandoverListState(AsyncState.ERROR));
    }
  };

  const getCurrentHandoverHander = async (resident: string) => {
    try {
      dispatch(ResidentActions.setCurrentHandoverState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.handover.get_current(resident));
      dispatch(ResidentActions.setCurrentHandover(res?.data));
      dispatch(ResidentActions.setCurrentHandoverState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(ResidentActions.setCurrentHandoverState(AsyncState.ERROR));
    }
  };

  return {
    list,
    current,
    listState,
    currentState,
    getListHander,
    createHandler,
    getCurrentHandoverHander,
  };
}
