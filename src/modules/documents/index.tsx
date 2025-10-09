import React from 'react';
import { Route } from 'react-router';
import { Params } from '@/interfaces';

import { DocumentPage, EditDocumentPage } from './pages';

function Index() {
  return (
    <Route path={'documents'} element={(<DocumentPage />) as React.ReactNode}>
      <Route
        path={'create'}
        element={(<EditDocumentPage />) as React.ReactNode}
      />
      <Route
        path={`edit/:${Params.ID}`}
        element={(<EditDocumentPage />) as React.ReactNode}
      />
    </Route>
  );
}

export default Index;
