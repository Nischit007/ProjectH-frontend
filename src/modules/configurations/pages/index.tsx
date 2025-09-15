import { lazy } from 'react';

const HomePage = lazy(() => import('./HomePage'));
const EditHomePage = lazy(() => import('./EditHomePage'));
const ConfigurationPage = lazy(() => import('./ConfigurationPage'));

export { HomePage, EditHomePage, ConfigurationPage };
