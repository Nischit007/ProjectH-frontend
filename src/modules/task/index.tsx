import React from 'react';
import { Route } from 'react-router';
import TaskPage from './page/TaskPage';



function Index() {
  return (
    <Route path={'task'}>
      <Route path={''} element={(<TaskPage/>) as React.ReactNode} />
    </Route>
  );
}

export default Index;
