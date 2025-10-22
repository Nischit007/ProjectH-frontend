import { PageLayout } from '@/components';

export default function DashboardPage() {
  return (
    <PageLayout
      title={{
        moduleName: 'Dashboard',
      }}
    >
      <div className="flex h-full w-full items-center justify-center">
        <div className="flex flex-col gap-1">
          <span className="text-3xl font-bold uppercase">Coming Soon</span>
          <span className="text-text-secondary text-sm">
            We’re working on something awesome. Stay tuned.
          </span>
        </div>
      </div>
    </PageLayout>
  );
}
