import React, { Suspense } from 'react';
import '@ant-design/v5-patch-for-react-19';
import { ConfigProvider } from 'antd';
import { Provider } from 'react-redux';
import { store } from '@/store';

import AppRoutes from './AppRoutes';
import { MyLoader } from './components';

function App() {
  return (
    <AntConfigProvider>
      <Suspense fallback={<MyLoader />}>
        <Provider store={store}>
          <AppRoutes />
        </Provider>
      </Suspense>
    </AntConfigProvider>
  );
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
