import { Link } from 'react-router';

import { PageLayout } from '@/components';
import { PageLinks } from '@/constants';
import { AppIcon } from '@/interfaces';
import { getIconsHandler } from '@/utils';

export default function ConfigurationPage() {
  const Links = [
    {
      name: 'Manage Home',
      icon: AppIcon.HOME,
      path: PageLinks.HOME.LIST,
    },
  ];
  return (
    <PageLayout
      title={{
        moduleName: 'Configurations',
      }}
    >
      <div className="grid grid-cols-4">
        {Links?.map((e, key) => {
          const Icon = getIconsHandler(e?.icon);
          return (
            <Link
              className="hover:text-brand-blue flex h-[120px] flex-col items-center justify-center gap-2 rounded-xl bg-white p-2"
              to={e?.path}
              key={key}
            >
              <Icon className="text-3xl" />
              <span className="text-md font-normal">{e?.name}</span>
            </Link>
          );
        })}
      </div>
    </PageLayout>
  );
}
