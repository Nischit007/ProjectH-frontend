import { PageLayout } from '@/components';
import {
  ResidentOverview,
  CriticalAlerts,
  IncidentSummary,
  StaffingLevels,
  RecentActivity,
  WoundManagement,
  ChartsDue,
  ShiftHandover,
  DoctorVisits,
  CareTasksPending,
  VitalsMonitoring,
  FamilyRequests,
} from '../components';

export default function DashboardPage() {
  return (
    <PageLayout
      title={{
        moduleName: 'Dashboard',
      }}
    >
      <div className="hide-scrollbar h-full overflow-scroll bg-gray-50 p-3">
        <div className="grid grid-cols-1 gap-2 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <ResidentOverview />
          </div>

          <div className="lg:col-span-3">
            <CriticalAlerts />
          </div>

          <div className="lg:col-span-9">
            <VitalsMonitoring />
          </div>

          <div className="lg:col-span-3">
            <IncidentSummary />
          </div>

          <div className="lg:col-span-3">
            <StaffingLevels />
          </div>

          <div className="lg:col-span-3">
            <WoundManagement />
          </div>

          <div className="lg:col-span-3">
            <ChartsDue />
          </div>

          <div className="lg:col-span-3">
            <ShiftHandover />
          </div>

          <div className="lg:col-span-3">
            <DoctorVisits />
          </div>

          <div className="lg:col-span-6">
            <RecentActivity />
          </div>

          <div className="lg:col-span-6">
            <CareTasksPending />
          </div>

          <div className="lg:col-span-6">
            <FamilyRequests />
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
