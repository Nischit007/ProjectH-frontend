import { Params } from '@/interfaces';

import React from 'react';
import { Route } from 'react-router';
import { UserPage, EditUserPage } from './pages';
import UserDetailsPage from './pages/UserDetailsPage';
import OverViewTab from './tabs/OverViewTab';

function Index() {
  return (
    <Route path={'users'}>
      <Route path={''} element={(<UserPage />) as React.ReactNode} />
      <Route path={'create'} element={(<EditUserPage />) as React.ReactNode} />
      <Route
        path={`details/:${Params.ID}`}
        element={(<UserDetailsPage />) as React.ReactNode}
      >
        <Route path="overview" element={<OverViewTab />} />
      </Route>
    </Route>
  );
}

export default Index;
