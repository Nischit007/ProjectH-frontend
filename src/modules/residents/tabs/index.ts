import { lazy } from 'react';

const ChartTab = lazy(() => import('./ChartTab'));
const NoteTab = lazy(() => import('./NoteTab'));
const FormTab = lazy(() => import('./FormTab'));
const OverviewTab = lazy(() => import('./OverviewTab'));

export { ChartTab, NoteTab, FormTab, OverviewTab };
