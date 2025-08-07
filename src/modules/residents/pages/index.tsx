import { lazy } from 'react';

const ResidentPage = lazy(() => import('./ResidentPage'));
const EditResidentPage = lazy(() => import('./EditResidentPage'));

export { ResidentPage, EditResidentPage };
