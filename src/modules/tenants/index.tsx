import React from 'react';
import { Route } from 'react-router';

import { Params } from '@/interfaces';

import { EditTenantPage, TenantPage } from './pages';

function Index() {
  return (
    <Route path={'tenants'}>
      <Route path={''} element={(<TenantPage />) as React.ReactNode} />
      <Route
        path={'create'}
        element={(<EditTenantPage />) as React.ReactNode}
      />
      <Route
        path={`edit/:${Params.ID}`}
        element={(<EditTenantPage />) as React.ReactNode}
      />
    </Route>
  );
}

export default Index;
