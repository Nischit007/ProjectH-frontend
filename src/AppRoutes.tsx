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
} from '@/modules';
import { AuthenticatePageLayout } from '@/components';
import { useAppSelector } from '@/hooks';
import { AuthState } from '@/store/app';
import { PageLinks } from '@/constants';

export default function AppRoutes() {
  return (
    <Routes>
      {AuthRoutes()}
      <Route element={<PrivateRoutes />}>
        {DashboardRoutes()}
        {UserRoutes()}
        {NoteRoutes()}
        {TaskRoutes()}
        {ResidentRoutes()}
        {IncidentRoutes()}
        {DocumentRoutes()}
        {ReportRoutes()}
        {KnowledgeBaseRoutes()}
      </Route>
    </Routes>
  );
}

function PrivateRoutes() {
  const authenticationState = useAppSelector(
    (state) => state.app.authenticationState
  );
  const navigate = useNavigate();
  useEffect(() => {
    if (authenticationState !== AuthState.AUTHROIZED) {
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
