import { useEffect } from 'react';
import { Outlet, Route, Routes, useNavigate } from 'react-router';

import {
  AuthRoutes,
  DashboardRoutes,
  NoteRoutes,
  ResidentRoutes,
  TaskRoutes,
  UserRoutes,
  IncidentRoutes,
  DocumentRoutes,
  ReportRoutes,
  KnowledgeBaseRoutes,
  TenantRoutes,
  ConfigurationsRoutes,
} from '@/modules';
import { AuthenticatePageLayout, MyLoader } from '@/components';
import { useAppSelector } from '@/hooks';
import { PageLinks } from '@/constants';

import { AppAuthState } from './interfaces';

export default function AppRoutes() {
  const { authenticationState } = useAppSelector((state) => state.app);
  if (authenticationState == AppAuthState.LOADING) {
    return <MyLoader />;
  }
  return (
    <Routes>
      <Route element={<PublicRoute />}>{AuthRoutes()}</Route>
      <Route element={<PrivateRoute />}>
        {DashboardRoutes()}
        {UserRoutes()}
        {NoteRoutes()}
        {TaskRoutes()}
        {ResidentRoutes()}
        {IncidentRoutes()}
        {DocumentRoutes()}
        {ReportRoutes()}
        {KnowledgeBaseRoutes()}
        {TenantRoutes()}
        {ConfigurationsRoutes()}
      </Route>
    </Routes>
  );
}

function PrivateRoute() {
  const authenticationState = useAppSelector(
    (state) => state.app.authenticationState
  );
  const navigate = useNavigate();
  useEffect(() => {
    if (authenticationState !== AppAuthState.AUTHROIZED) {
      navigate(PageLinks.AUTH.LOGIN);
      return;
    }
  }, [authenticationState]);

  return (
    <AuthenticatePageLayout>
      <Outlet />
    </AuthenticatePageLayout>
  );
}

function PublicRoute() {
  const authenticationState = useAppSelector(
    (state) => state.app.authenticationState
  );
  const navigate = useNavigate();
  useEffect(() => {
    if (authenticationState === AppAuthState.AUTHROIZED) {
      navigate(PageLinks.SYSTEM.DASHBOARD);
      return;
    }
  }, [authenticationState]);

  return <Outlet />;
}
