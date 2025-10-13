import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { ResidentActions } from '@/store';
import { handleUnknownError } from '@/utils';
import { AsyncState, type ApiCallbackFunction } from '@/interfaces';
import { useAppDispatch, useAppSelector } from '@/hooks';

export default function useResidentPreferenceApi() {
  const { getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const {
    preference: { details: quickCharts, state: quickChartState },
    recentScreen: { list: recentScreen, state: recentScreenState },
  } = useAppSelector((state) => state?.resident);

  const editQuickChartHandler = async (
    payload: any,
    cb?: ApiCallbackFunction
  ) => {
    try {
      const res: any = await putApi(
        ApiEndPoints.resident.put_preference(payload?.id),
        payload
      );
      typeof cb?.onSuccess == 'function' && (await cb?.onSuccess(res));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      typeof cb?.onError == 'function' &&
        (await cb?.onError(handledError?.message));
    }
  };
  const getRecentScreenHandler = async (
    resident: string,
    cb?: ApiCallbackFunction
  ) => {
    try {
      dispatch(ResidentActions.setRecentScreenState(AsyncState.LOADING));
      const res = await getApi(
        ApiEndPoints.resident.get_residentScreen(resident)
      );
      dispatch(ResidentActions.setRecentScreen(res?.data));

      dispatch(ResidentActions.setRecentScreenState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      typeof cb?.onError == 'function' &&
        (await cb?.onError(handledError?.message));
      dispatch(ResidentActions.setRecentScreenState(AsyncState.ERROR));
    }
  };

  const getQuickChartPositionHander = async (id: string) => {
    try {
      dispatch(ResidentActions.setPreferenceState(AsyncState.LOADING));
      const res = await getApi(ApiEndPoints.resident.get_preference(id));
      dispatch(ResidentActions.setPreferenceDetails(res?.data));
      dispatch(ResidentActions.setPreferenceState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(ResidentActions.setPreferenceState(AsyncState.ERROR));
    }
  };

  return {
    quickChartState,
    quickCharts,
    recentScreenState,
    recentScreen,
    getQuickChartPositionHander,
    editQuickChartHandler,
    getRecentScreenHandler,
  };
}
