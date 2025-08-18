import { useParams } from 'react-router';

import type { Params } from '@/interfaces';
import { PageLayout } from '@/components';

export default function UserDetailsPage() {
  const { id } = useParams<Params>();
  return (
    <PageLayout
      title={{
        moduleName: 'Users',
        pageName: 'List',
      }}
    >
      <div className="h-full rounded-lg bg-white p-4"></div>
    </PageLayout>
  );
}
