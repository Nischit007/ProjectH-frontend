import React, { Suspense, useEffect } from 'react';
import '@ant-design/v5-patch-for-react-19';
import { ConfigProvider } from 'antd';
import { Provider, useDispatch } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import { store } from '@/store';
import AppRoutes from './AppRoutes';
import InitialSetup from '@/contents/initialSetup';
import { MyLoader, ErrorBoundary } from '@/components';
import { getAccessToken } from '@/utils';
import { AppActions } from '@/store/slices/app';
import { useAuthorizationApi, useOptionApi } from '@/apiHooks';
import { AppAuthState } from '@/interfaces';
import { useAppSelector, useAuthorization } from '@/hooks';
import { FilterContextProvider, InvokeFunctionProvider } from '@/context';

function App() {
  return (
    <AntConfigProvider>
      <Suspense fallback={<MyLoader />}>
        <ErrorBoundary>
          <Provider store={store}>
            <FilterContextProvider>
              <InvokeFunctionProvider>
                <>
                  <ToastContainer position="bottom-right" />
                  <AppRoutes />
                  <AuthInitializer />
                </>
              </InvokeFunctionProvider>
            </FilterContextProvider>
          </Provider>
        </ErrorBoundary>
      </Suspense>
    </AntConfigProvider>
  );
}

function AuthInitializer() {
  const dispatch = useDispatch();
  const { getCurrentProfile } = useAuthorizationApi();
  const { currentHome, profile, isSuperAdmin } = useAuthorization();
  const { isAppLoading, authenticationState } = useAppSelector(
    (state) => state.app
  );
  const {
    getHomeOptions,
    getFloorOptions,
    getResidentOptions,
    getUserOptions,
  } = useOptionApi();

  useEffect(() => {
    (async () => {
      if (getAccessToken()) {
        await getCurrentProfile();
      } else {
        dispatch(
          AppActions.updateAuthenticationState(AppAuthState.UNAUTHROIZED)
        );
      }
    })();
  }, []);

  // fetch options on authenticate
  useEffect(() => {
    if (authenticationState !== AppAuthState.AUTHROIZED || !profile) return;
    if (isSuperAdmin) return;
    (async () => {
      await Promise.all([
        getHomeOptions(),
        getUserOptions(),
        currentHome?.id && getFloorOptions(),
        getResidentOptions(),
      ]);
    })();
  }, [authenticationState, currentHome, profile, isSuperAdmin]);

  if (isAppLoading || authenticationState == AppAuthState.LOADING) {
    return <MyLoader />;
  }
  return (
    <>
      {authenticationState !== AppAuthState.UNAUTHROIZED &&
        profile?.force_password_change && <InitialSetup />}
    </>
  );
}

function AntConfigProvider({ children }: { children: React.ReactElement }) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#3454d1',
          borderRadius: 4,
          fontSize: 12,
          fontFamily: 'Inter',
        },

        components: {
          Button: {
            fontSizeIcon: 20,
            fontSizeLG: 14,
          },
          Table: {
            headerBg: 'transparent',
            headerBorderRadius: 0,
          },
          Radio: {
            dotColorDisabled: '#3454d1',
            colorTextDisabled: '#0c1e2d',
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}

export default App;
