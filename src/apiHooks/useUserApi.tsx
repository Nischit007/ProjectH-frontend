import { ApiEndPoints } from '@/constants';
import { useAppDispatch } from '@/hooks';
import { ApiClient } from '@/services';
import { UserStoreActons } from '@/store/user';
import { AsyncListState, type ApiCallbackFunction } from '@/interfaces';

export default function useUserApi() {
  const { postApi, getApi } = ApiClient();
  const dispatch = useAppDispatch();

  const createHandler = async (payload: any, cb?: ApiCallbackFunction) => {
    try {
      const res: any = await postApi(ApiEndPoints.user.post_create, payload);
      const isSuccess = res?.status;
      if (!isSuccess) {
        throw res?.message;
      }
      typeof cb?.onSuccess == 'function' && (await cb?.onSuccess(res));
    } catch (err) {
      typeof cb?.onError == 'function' && (await cb?.onError(err));
    }
  };

  const getListHander = async () => {
    try {
      dispatch(UserStoreActons.setState(AsyncListState.LOADING));

      const res = await getApi(ApiEndPoints.user.get_list);
      dispatch(UserStoreActons.setList(res?.data));
      dispatch(UserStoreActons.setState(AsyncListState.SUCCESS));
    } catch (err) {
      console.log(err);
      dispatch(UserStoreActons.setState(AsyncListState.ERROR));
    }
  };

  return {
    getListHander,
    createHandler,
  };
}
