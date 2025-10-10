import React from 'react';
import { Route } from 'react-router';

import { IncidentPage, EditIncidentPage } from './pages';
import { Params } from '@/interfaces';

function Index() {
  return (
    <Route path={'incidents'}>
      <Route path={''} element={(<IncidentPage />) as React.ReactNode}>
        <Route
          path={'create'}
          element={(<EditIncidentPage />) as React.ReactNode}
        />
        <Route
          path={`edit/:${Params.ID}`}
          element={(<EditIncidentPage />) as React.ReactNode}
        />
        <Route
          path={`view/:${Params.ID}`}
          element={(<EditIncidentPage isViewMode />) as React.ReactNode}
        />
      </Route>
    </Route>
  );
}

export default Index;
