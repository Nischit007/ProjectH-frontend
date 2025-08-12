import { lazy } from 'react';

const DocumentPage = lazy(() => import('./DocumentPage'));
const EditDocumentPage = lazy(() => import('./EditDocumentPage'));

export { DocumentPage, EditDocumentPage };
