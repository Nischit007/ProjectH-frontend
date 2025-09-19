import React from 'react';
import { Route } from 'react-router';
import { LoginPage, PageNotFoundError } from './pages';

function Index() {
  return (
    <Route path={''}>
      <Route path={''} element={(<LoginPage />) as React.ReactNode} />
      <Route path={'*'} element={<PageNotFoundError />} />
    </Route>
  );
}

export default Index;
