import { lazy } from 'react';

const NotePage = lazy(() => import('./NotePage'));
const EditNotePage = lazy(() => import('./EditNotePage'));

export { NotePage, EditNotePage };
