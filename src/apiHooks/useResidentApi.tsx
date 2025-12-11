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

export default function useResidentApi() {
  const { postApi, getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const {
    resident: { list, listState, details, detailsState },
  } = useAppSelector((state) => state?.resident);

  const { setAppLoading } = useAuthorization();

  const createHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const res: any = await postApi(
        ApiEndPoints.resident.post_create,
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

  const getListHander = async (query?: ListQuery) => {
    try {
      dispatch(ResidentActions.setResidentListState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.resident.get_list, query);
      dispatch(ResidentActions.setResidentList(res?.data));
      dispatch(ResidentActions.setResidentListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(`Failed to load residents: ${handledError?.message}`);
      dispatch(ResidentActions.setResidentListState(AsyncState.ERROR));
    }
  };

  const getDetailsHander = async (id: string) => {
    try {
      dispatch(ResidentActions.setResidentDetailsState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.resident.get_details(id));
      dispatch(ResidentActions.setResidentDetails(res?.data));
      dispatch(ResidentActions.setResidentDetailsState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(ResidentActions.setResidentDetailsState(AsyncState.ERROR));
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
