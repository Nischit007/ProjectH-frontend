import { Routes } from 'react-router';

import { AuthRoutes, DashboardRoutes } from './modules';
import { ConfigProvider } from 'antd';
import type React from 'react';

function App() {
  return (
    <AntConfigProvider>
      <Routes>
        {AuthRoutes()}
        {DashboardRoutes()}
      </Routes>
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
