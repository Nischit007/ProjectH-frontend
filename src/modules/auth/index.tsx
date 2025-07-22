import React from 'react';
import { Route } from 'react-router';
import { LoginPage } from './pages';

function Index() {
  return (
    <Route path={''}>
      <Route path={''} element={(<LoginPage />) as React.ReactNode} />
    </Route>
  );
}

export default Index;
