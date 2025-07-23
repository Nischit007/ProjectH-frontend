import { Routes } from 'react-router';
import { AuthRoutes, DashboardRoutes } from './modules';

export default function AppRoutes() {
  return (
    <Routes>
      {AuthRoutes()}
      {DashboardRoutes()}
    </Routes>
  );
}
