import { lazy } from 'react';

const ChartTab = lazy(() => import('./ChartTab'));
const NoteTab = lazy(() => import('./NoteTab'));
const FormTab = lazy(() => import('./formTab/index'));
const OverviewTab = lazy(() => import('./OverviewTab'));
const CareplanTab = lazy(() => import('./CareplanTab'));

export { ChartTab, NoteTab, FormTab, OverviewTab, CareplanTab };
