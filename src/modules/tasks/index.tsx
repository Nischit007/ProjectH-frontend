import React from 'react';
import { Route } from 'react-router';

import { TaskPage } from './pages';

function Index() {
  return (
    <Route path={'tasks'}>
      <Route path={''} element={(<TaskPage />) as React.ReactNode} />
    </Route>
  );
}

export default Index;
