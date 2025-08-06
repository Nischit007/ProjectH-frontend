import React from 'react';
import { Route } from 'react-router';
import NotePage from './page/NotePage';


function Index() {
  return (
    <Route path={'note'}>
      <Route path={''} element={(<NotePage />) as React.ReactNode} />
    </Route>
  );
}

export default Index;
