import React from 'react';
import { Route } from 'react-router';
import { ReportPage } from './pages';

function Index() {
  return (
    <Route path={'reports'}>
      <Route path={''} element={(<ReportPage />) as React.ReactNode} />
    </Route>
  );
}

export default Index;
