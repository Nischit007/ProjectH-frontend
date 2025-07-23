import React from 'react';
import { Route } from 'react-router';
import { DashboardPage } from './pages';

function Index() {
  return (
    <Route path={'dashboard'}>
      <Route path={''} element={(<DashboardPage />) as React.ReactNode} />
    </Route>
  );
}

export default Index;
