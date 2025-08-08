import { lazy } from 'react';

const TaskPage = lazy(() => import('./TaskPage'));
const EditTaskPage = lazy(() => import('./EditTaskPage'));

export { TaskPage, EditTaskPage };
