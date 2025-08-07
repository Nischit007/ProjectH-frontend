import React from 'react';
import { Route } from 'react-router';

import { NotePage } from './pages';

function Index() {
  return (
    <Route path={'notes'}>
      <Route path={''} element={(<NotePage />) as React.ReactNode} />
    </Route>
  );
}

export default Index;
