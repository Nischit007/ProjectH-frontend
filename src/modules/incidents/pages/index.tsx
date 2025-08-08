import { lazy } from 'react';

const IncidentPage = lazy(() => import('./IncidentPage'));
const EditIncidentPage = lazy(() => import('./EditIncidentPage'));

export { IncidentPage, EditIncidentPage };
