import React from 'react';
import { Route } from 'react-router';

import { TaskPage, EditTaskPage } from './pages';

function Index() {
  return (
    <Route path={'tasks'}>
      <Route path={''} element={(<TaskPage />) as React.ReactNode}>
        <Route
          path={'create'}
          element={(<EditTaskPage />) as React.ReactNode}
        />
      </Route>
    </Route>
  );
}

export default Index;
