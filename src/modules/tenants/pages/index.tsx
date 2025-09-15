import { lazy } from 'react';

const TenantPage = lazy(() => import('./TenantPage'));
const EditTenantPage = lazy(() => import('./EditTenantPage'));

export { TenantPage, EditTenantPage };
