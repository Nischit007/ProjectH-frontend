import { lazy } from 'react';

const UserPage = lazy(() => import('./UserPage'));
const EditUserPage = lazy(() => import('./EditUserPage'));

export { UserPage, EditUserPage };
