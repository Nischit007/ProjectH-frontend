import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { ResidentActions } from '@/store';
import { handleUnknownError } from '@/utils';
import { AsyncState, FormType, type ApiCallbackFunction } from '@/interfaces';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';

export default function useCarePlanApi() {
  const { postApi, getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const {
    carePlanEvaluation: { list, listState, details, detailsState },
  } = useAppSelector((state) => state?.resident);

  const { setAppLoading } = useAuthorization();

  const editCommentHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const isEdit = payload?.id;
      let res: any;
      if (isEdit) {
        res = await putApi(ApiEndPoints.carePlan.put_comment(isEdit), payload);
      } else {
        res = await postApi(
          ApiEndPoints.carePlan.post_comment(payload?.form),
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

  const getListHander = async (resident: string, form: FormType) => {
    try {
      dispatch(ResidentActions.setCarePlanState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.carePlan.get_list(resident, form));
      dispatch(ResidentActions.setCarePlanEvaluationList(res?.data));
      dispatch(ResidentActions.setCarePlanState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(ResidentActions.setCarePlanState(AsyncState.ERROR));
    }
  };

  return {
    list,
    details,
    listState,
    detailsState,
    getListHander,
    editCommentHandler,
  };
}
