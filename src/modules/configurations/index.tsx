import React from 'react';
import { Route } from 'react-router';

import { EditHomePage, HomePage, ConfigurationPage } from './pages';

function Index() {
  return (
    <Route path="">
      <Route path={'homes'}>
        <Route path={''} element={(<HomePage />) as React.ReactNode} />
        <Route
          path={'create'}
          element={(<EditHomePage />) as React.ReactNode}
        />
      </Route>
      <Route path="configurations" element={<ConfigurationPage />} />
    </Route>
  );
}

export default Index;
