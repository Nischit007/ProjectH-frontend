import React from 'react';
import { Route } from 'react-router';
import { UserPage } from './pages';

function Index() {
  return (
    <Route path={'users'}>
      <Route path={''} element={(<UserPage />) as React.ReactNode} />
    </Route>
  );
}

export default Index;
