import React, { Suspense, useEffect } from 'react';
import '@ant-design/v5-patch-for-react-19';
import { ConfigProvider } from 'antd';
import { Provider, useDispatch } from 'react-redux';

import { store } from '@/store';

import AppRoutes from './AppRoutes';
import { MyLoader } from './components';
import { getAccessToken } from './utils';
import { AppStoreActons } from './store/app';
import { useAuthorizationApi } from './apiHooks';
import { AppAuthState } from './interfaces';

function App() {
  return (
    <AntConfigProvider>
      <Suspense fallback={<MyLoader />}>
        <Provider store={store}>
          <AppRoutes />
          <AuthInitializer />
        </Provider>
      </Suspense>
    </AntConfigProvider>
  );
}

function AuthInitializer() {
  const dispatch = useDispatch();
  const { getCurrentProfile } = useAuthorizationApi();

  useEffect(() => {
    (async () => {
      if (getAccessToken()) {
        await getCurrentProfile();
      } else {
        dispatch(
          AppStoreActons.updateAuthenticationState(AppAuthState.UNAUTHROIZED)
        );
      }
    })();
  }, []);

  return <></>;
}

function AntConfigProvider({ children }: { children: React.ReactElement }) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#3454d1',
          borderRadius: 4,
          fontSize: 14,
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
