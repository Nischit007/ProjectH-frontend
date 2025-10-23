import React from 'react';
import { Route } from 'react-router';

import { Params } from '@/interfaces';

import { UserPage, EditUserPage, UserDetailsPage } from './pages';
import { OverViewTab } from './tabs';

function Index() {
  return (
    <Route path={'users'}>
      <Route path={''} element={(<UserPage />) as React.ReactNode} />
      <Route path={'create'} element={(<EditUserPage />) as React.ReactNode} />
      <Route
        path={`edit/:${Params.ID}`}
        element={(<EditUserPage />) as React.ReactNode}
      />

      <Route
        path={`details/:${Params.ID}`}
        element={(<UserDetailsPage />) as React.ReactNode}
      >
        <Route path="" element={<OverViewTab />} />
      </Route>
    </Route>
  );
}

export default Index;
