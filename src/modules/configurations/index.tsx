import React from 'react';
import { Route } from 'react-router';

import { Params } from '@/interfaces';

import { EditHomePage, HomePage, ConfigurationPage } from './pages';

function Index() {
  return (
    <>
      <Route path={'homes'} element={(<HomePage />) as React.ReactNode}>
        <Route
          path={'create'}
          element={(<EditHomePage />) as React.ReactNode}
        />
        <Route
          path={`edit/:${Params.ID}`}
          element={(<EditHomePage />) as React.ReactNode}
        />
      </Route>
      <Route path="configurations" element={<ConfigurationPage />} />
    </>
  );
}

export default Index;
