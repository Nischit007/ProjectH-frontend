import { lazy } from 'react';

const LoginPage = lazy(() => import('./LoginPage'));
const PageNotFoundError = lazy(() => import('./PageNotFoundError'));

export { LoginPage, PageNotFoundError };
