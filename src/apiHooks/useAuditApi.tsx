import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { AuditActions } from '@/store';
import { handleUnknownError } from '@/utils';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { AsyncState, SystemModule, type ListQuery } from '@/interfaces';

export default function useAuditApi() {
  const { getApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { list, listState } = useAppSelector((state) => state?.audit);

  const getListHander = async (
    module: SystemModule,
    id: string,
    query?: ListQuery
  ) => {
    try {
      dispatch(AuditActions.setListState(AsyncState.LOADING));
      const apiEndPoints = (() => {
        switch (module) {
          case SystemModule.CHART:
            return ApiEndPoints.audit.get_chart(id);
          case SystemModule.WOUND:
            return ApiEndPoints.audit.get_wound(id);
          case SystemModule.RESIDENT:
            return ApiEndPoints.audit.get_resident(id);
          case SystemModule.USER:
            return ApiEndPoints.audit.get_user(id);
          case SystemModule.FORM:
            return ApiEndPoints.audit.get_form(id);
          case SystemModule.DOCUMENT:
            return ApiEndPoints.audit.get_document(id);
          case SystemModule.NOTE:
            return ApiEndPoints.audit.get_note(id);
          case SystemModule.INCIDENT:
            return ApiEndPoints.audit.get_incident(id);
          case SystemModule.TASK:
            return ApiEndPoints.audit.get_task(id);
          default:
            return '';
        }
      })();
      dispatch(AuditActions.setList([]));
      const res = await getApi(apiEndPoints, query);
      dispatch(AuditActions.setList(res?.data));
      dispatch(AuditActions.setListState(AsyncState.IDLE));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(AuditActions.setListState(AsyncState.ERROR));
    }
  };

  return {
    list,
    listState,
    getListHander,
  };
}
