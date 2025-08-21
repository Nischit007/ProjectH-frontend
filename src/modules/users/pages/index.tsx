import { lazy } from 'react';

const UserPage = lazy(() => import('./UserPage'));
const EditUserPage = lazy(() => import('./EditUserPage'));
const UserDetailsPage = lazy(() => import('./UserDetailsPage'));

export { UserPage, EditUserPage, UserDetailsPage };
