import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { ChartActions } from '@/store';
import { handleUnknownError } from '@/utils';
import {
  AsyncState,
  Chart,
  type ApiCallbackFunction,
  type ListQuery,
} from '@/interfaces';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';

export default function useChartApi() {
  const { postApi, getApi, putApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { details, detailsState, list, listState } = useAppSelector(
    (state) => state?.chart
  );

  const { setAppLoading } = useAuthorization();

  const editHandler = async (
    type: Chart,
    payload: any,
    cb?: ApiCallbackFunction
  ) => {
    try {
      setAppLoading(true);
      const isEdit = payload?.id;
      let res: any;
      const endPoints = (() => {
        switch (type) {
          case Chart.WOUND:
            return isEdit
              ? ApiEndPoints.chart.put_details_wound(payload?.id)
              : ApiEndPoints.chart.post_create_wound;
          case Chart.WOUND_RECORD:
            return isEdit
              ? ApiEndPoints.chart.put_details_woundRecord(payload?.id)
              : ApiEndPoints.chart.post_create_woundRecord(payload?.wound);
          default:
            return isEdit
              ? ApiEndPoints.chart.put_details(isEdit)
              : ApiEndPoints.chart.post_create;
        }
      })();
      if (payload?.id) {
        res = await putApi(endPoints, payload);
      } else {
        res = await postApi(endPoints, payload);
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

  const getListHander = async (
    type: Chart,
    query: ListQuery,
    woundId?: string
  ) => {
    try {
      dispatch(ChartActions.setListState(AsyncState.LOADING));
      const endPoints = (() => {
        switch (type) {
          case Chart.WOUND:
            return ApiEndPoints.chart.get_list_wound;
          case Chart.WOUND_RECORD:
            return ApiEndPoints.chart.get_list_woundRecord(woundId as string);
          default:
            return ApiEndPoints.chart.get_list(type);
        }
      })();
      const res = await getApi(endPoints, query);
      dispatch(
        ChartActions.setList({
          data: res?.data || [],
          type: type,
        })
      );
      dispatch(ChartActions.setListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(ChartActions.setListState(AsyncState.ERROR));
    }
  };

  const getDetailsHander = async (type: Chart, id: string) => {
    try {
      dispatch(ChartActions.setDetailsState(AsyncState.LOADING));
      const endPoints = (() => {
        switch (type) {
          case Chart.WOUND:
            return ApiEndPoints.chart.get_details_wound(id);
          case Chart.WOUND_RECORD:
            return ApiEndPoints.chart.get_details_woundRecord(id);
          default:
            return ApiEndPoints.chart.get_details(id);
        }
      })();
      const res = await getApi(endPoints);
      dispatch(ChartActions.setDetails(res?.data));
      dispatch(ChartActions.setDetailsState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(ChartActions.setDetailsState(AsyncState.ERROR));
    }
  };

  return {
    details,
    detailsState,
    list,
    listState,
    getListHander,
    getDetailsHander,
    editHandler,
  };
}
