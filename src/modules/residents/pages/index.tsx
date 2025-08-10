import { lazy } from 'react';

const ResidentPage = lazy(() => import('./ResidentPage'));
const EditResidentPage = lazy(() => import('./EditResidentPage'));
const ResidentDetailsPage = lazy(() => import('./ResidentDetailsPage'));

export { ResidentPage, EditResidentPage, ResidentDetailsPage };
