import React from 'react';
import { Route } from 'react-router';

import { NotePage, EditNotePage } from './pages';

function Index() {
  return (
    <Route path={'notes'}>
      <Route path={''} element={(<NotePage />) as React.ReactNode}>
        <Route
          path={'create'}
          element={(<EditNotePage />) as React.ReactNode}
        />
      </Route>
    </Route>
  );
}

export default Index;
