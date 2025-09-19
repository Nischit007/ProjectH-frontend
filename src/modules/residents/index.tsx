import React from 'react';
import { Route } from 'react-router';

import { Params } from '@/interfaces';

import { ResidentPage, EditResidentPage, ResidentDetailsPage } from './pages';
import { OverviewTab, FormTab, NoteTab, ChartTab, CareplanTab } from './tabs';

function Index() {
  return (
    <Route path={'residents'}>
      <Route path={''} element={(<ResidentPage />) as React.ReactNode} />
      <Route
        path={'create'}
        element={(<EditResidentPage />) as React.ReactNode}
      />
      <Route
        path={`edit/:${Params.ID}`}
        element={(<EditResidentPage />) as React.ReactNode}
      />
      <Route
        path={`details/:${Params.ID}`}
        element={(<ResidentDetailsPage />) as React.ReactNode}
      >
        <Route path="" element={<OverviewTab />} />
        <Route path="forms" element={<FormTab />} />
        <Route path="notes" element={<NoteTab />} />
        <Route path="charts" element={<ChartTab />} />
        <Route path="care-plan" element={<CareplanTab />} />
      </Route>
    </Route>
  );
}

export default Index;
