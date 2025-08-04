import type React from 'react';
import '@ant-design/v5-patch-for-react-19';

import { ConfigProvider } from 'antd';
import { Provider } from 'react-redux';

import { store } from '@/store';

import AppRoutes from './AppRoutes';

import Routes from './Routes';
import { store } from '@/store';


    
function App() {
  return (
    <AntConfigProvider>
      <Provider store={store}>
        <AppRoutes />
      </Provider>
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
          fontSize: 12,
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
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}

export default App;
