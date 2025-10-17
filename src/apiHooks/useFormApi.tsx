import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { FormActions } from '@/store';
import { handleUnknownError } from '@/utils';
import {
  AsyncState,
  type ApiCallbackFunction,
  type ListQuery,
} from '@/interfaces';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';

export default function useFormApi() {
  const { postApi, getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { list, listState, details, detailsState } = useAppSelector(
    (state) => state?.form
  );

  const { setAppLoading } = useAuthorization();

  const editHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      let res: any;
      if (payload?.id) {
        res = await putApi(ApiEndPoints.form.put_details(payload?.id), payload);
      } else {
        res = await postApi(ApiEndPoints?.form?.post_create, payload);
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

  const getListHander = async (query?: Partial<ListQuery>) => {
    try {
      dispatch(FormActions.setListState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.form.get_list, query);
      dispatch(FormActions.setList(res?.data));
      dispatch(FormActions.setListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(FormActions.setListState(AsyncState.ERROR));
    }
  };

  const getDetailsHander = async (id: string) => {
    try {
      dispatch(FormActions.setDetailsState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.form.get_details(id));
      dispatch(FormActions.setDetails(res?.data));
      dispatch(FormActions.setDetailsState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(FormActions.setDetailsState(AsyncState.ERROR));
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
