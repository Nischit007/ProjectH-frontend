import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { ResidentActions } from '@/store';
import { handleUnknownError } from '@/utils';
import { AsyncState, type ApiCallbackFunction } from '@/interfaces';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';

export default function useCarePlanEvaluationApi() {
  const { postApi, getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const {
    carePlanEvaluation: { list, listState, details, detailsState },
  } = useAppSelector((state) => state?.resident);

  const { setAppLoading } = useAuthorization();

  const editHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const isEdit = payload?.id;
      let res: any;
      if (isEdit) {
        res = await putApi(
          ApiEndPoints.carePlanEvaluation.put_details(isEdit),
          payload
        );
      } else {
        res = await postApi(
          ApiEndPoints.carePlanEvaluation.post_create,
          payload
        );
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

  const getListHander = async (resident: string) => {
    try {
      dispatch(
        ResidentActions.setCarePlanEvaluationListState(AsyncState.LOADING)
      );
      const res = await getApi(
        ApiEndPoints.carePlanEvaluation.get_list(resident)
      );
      dispatch(ResidentActions.setCarePlanEvaluationList(res?.data));
      dispatch(ResidentActions.setCarePlanEvaluationListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(
        ResidentActions.setCarePlanEvaluationListState(AsyncState.ERROR)
      );
    }
  };

  const getDetailsHander = async (id: string) => {
    try {
      dispatch(
        ResidentActions.setCarePlanEvaluationDetailsState(AsyncState.LOADING)
      );
      const res = await getApi(ApiEndPoints.carePlanEvaluation.get_details(id));
      dispatch(ResidentActions.setCarePlanEvaluationDetails(res?.data));
      dispatch(
        ResidentActions.setCarePlanEvaluationDetailsState(AsyncState.IDLE)
      );
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(
        ResidentActions.setCarePlanEvaluationDetailsState(AsyncState.ERROR)
      );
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
