import React from 'react';
import { Route } from 'react-router';
import { ResidentPage, EditResidentPage } from './pages';

function Index() {
  return (
    <Route path={'residents'}>
      <Route path={''} element={(<ResidentPage />) as React.ReactNode} />
      <Route
        path={'create'}
        element={(<EditResidentPage />) as React.ReactNode}
      />
    </Route>
  );
}

export default Index;
