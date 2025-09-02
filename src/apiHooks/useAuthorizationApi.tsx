import { ApiEndPoints } from '@/constants';
import { useAppDispatch } from '@/hooks';
import { AppAuthState, type ApiCallbackFunction } from '@/interfaces';
import { ApiClient } from '@/services';
import { setAccessToken } from '@/utils';
import { AppStoreActons } from '@/store/app';

export default function useAuthorizationApi() {
  const { postApi, getApi } = ApiClient();
  const dispatch = useAppDispatch();
  const loginHandler = async (
    payload: {
      username: string;
      password: string;
    },
    cb?: ApiCallbackFunction
  ) => {
    try {
      const res: any = await postApi(ApiEndPoints.auth.post_login, payload);
      const isSuccess = res?.status;
      if (!isSuccess) {
        throw res?.message;
      }
      const token = res?.data?.jwt;
      setAccessToken(token);
      dispatch(
        AppStoreActons.updateAuthenticationState(AppAuthState.AUTHROIZED)
      );
      typeof cb?.onSuccess == 'function' && (await cb?.onSuccess(res));
    } catch (err) {
      typeof cb?.onError == 'function' && (await cb?.onError(err));
    }
  };

  const getCurrentProfile = async () => {
    try {
      const res = await getApi(ApiEndPoints.auth.get_curret);
      dispatch(AppStoreActons.setProfile(res?.data));
      dispatch(
        AppStoreActons.updateAuthenticationState(AppAuthState.AUTHROIZED)
      );
    } catch (err) {
      dispatch(
        AppStoreActons.updateAuthenticationState(AppAuthState.UNAUTHROIZED)
      );
      console.log(err);
    }
  };

  const logoutHandler = () => {
    dispatch(
      AppStoreActons.updateAuthenticationState(AppAuthState.UNAUTHROIZED)
    );
  };

  return {
    getCurrentProfile,
    loginHandler,
    logoutHandler,
  };
}
