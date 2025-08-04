import { ConfigProvider } from 'antd';
import type React from 'react';
import AppRoutes from './Routes';



    
function App() {
  return (
    <AntConfigProvider>
      <AppRoutes />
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
