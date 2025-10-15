import React from 'react';
import { Route } from 'react-router';

import { IncidentPage } from './pages';

function Index() {
  return (
    <Route path={'incidents'}>
      <Route path={''} element={(<IncidentPage />) as React.ReactNode} />
    </Route>
  );
}

export default Index;
