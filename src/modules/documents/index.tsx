import React from 'react';
import { Route } from 'react-router';
import { DocumentPage, EditDocumentPage } from './pages';

function Index() {
  return (
    <Route path={'documents'}>
      <Route path={''} element={(<DocumentPage />) as React.ReactNode}>
        <Route
          path={'create'}
          element={(<EditDocumentPage />) as React.ReactNode}
        />
      </Route>
    </Route>
  );
}

export default Index;
