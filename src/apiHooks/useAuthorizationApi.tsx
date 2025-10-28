import { toast } from 'react-toastify';

import { ApiEndPoints, PageLinks } from '@/constants';
import { useAppDispatch, useAuthorization } from '@/hooks';
import { ApiClient } from '@/services';
import { AppActions } from '@/store';
import { handleUnknownError, setAccessToken } from '@/utils';
import { AppAuthState, UserType, type ApiCallbackFunction } from '@/interfaces';
import { useNavigate } from 'react-router';

export default function useAuthorizationApi() {
  const { postApi, getApi, patchApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { setAppLoading } = useAuthorization();
  const navigate = useNavigate();
  const loginHandler = async (
    payload: {
      username: string;
      password: string;
      type: UserType;
    },
    cb?: ApiCallbackFunction
  ) => {
    try {
      // API endpoint, based on user login
      const url =
        payload?.type === UserType.SUPER_ADMIN
          ? ApiEndPoints?.auth?.post_superAdminLogin
          : ApiEndPoints.auth.post_login;

      const res: any = await postApi(url, payload);
      const isSuccess = res?.status;
      if (!isSuccess) {
        throw res?.message;
      }
      const token = res?.data?.jwt;
      setAccessToken(token);
      dispatch(AppActions.updateAuthenticationState(AppAuthState.AUTHROIZED));
      typeof cb?.onSuccess == 'function' && (await cb?.onSuccess(res));
    } catch (err) {
      const handledError = handleUnknownError(err);

      typeof cb?.onError == 'function' &&
        (await cb?.onError(handledError?.message));
    }
  };

  const getCurrentProfile = async () => {
    try {
      const res = await getApi(ApiEndPoints.auth.get_curret);
      dispatch(AppActions.setProfile(res?.data));
      dispatch(AppActions.updateAuthenticationState(AppAuthState.AUTHROIZED));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      dispatch(AppActions.updateAuthenticationState(AppAuthState.UNAUTHROIZED));
      setAccessToken('');
    }
  };
  const switchHomeHandler = async (home: string, cb: ApiCallbackFunction) => {
    try {
      setAppLoading(true);
      const res: any = await postApi(ApiEndPoints.auth.post_switchHome(home));
      toast.success(res?.message || 'Home switched successfully');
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

  const passwordChangeHandler = async (
    payload: any,
    cb: ApiCallbackFunction
  ) => {
    try {
      const res: any = await patchApi(
        ApiEndPoints.auth.patch_passwordChange,
        payload
      );
      typeof cb?.onSuccess == 'function' && (await cb?.onSuccess(res));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
      typeof cb?.onError == 'function' &&
        (await cb?.onError(handledError?.message));
    } finally {
    }
  };

  const logoutHandler = () => {
    setAccessToken('');
    navigate(PageLinks.AUTH.LOGIN);
    window.location.reload();
    dispatch(AppActions.updateAuthenticationState(AppAuthState.UNAUTHROIZED));
  };

  return {
    getCurrentProfile,
    loginHandler,
    logoutHandler,
    switchHomeHandler,
    passwordChangeHandler,
  };
}
