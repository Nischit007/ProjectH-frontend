import React from 'react';
import { Route } from 'react-router';
import { KnowledgeBasePage } from './pages';

function Index() {
  return (
    <Route path={'knowledge-base'}>
      <Route path={''} element={(<KnowledgeBasePage />) as React.ReactNode} />
    </Route>
  );
}

export default Index;
