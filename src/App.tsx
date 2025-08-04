import type React from 'react';
import AppRoutes from './Routes';

import { ConfigProvider } from 'antd';
import { Provider } from 'react-redux';

import Routes from './Routes';
import { store } from '@/store';


    
function App() {
  return (
    <AntConfigProvider>
      <Provider store={store}>
        <Routes />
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
          fontSize: 10,
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}

export default App;
