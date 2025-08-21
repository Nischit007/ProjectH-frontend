import { useParams, Outlet } from 'react-router';

import { useRouting } from '@/hooks';
import type { IUser, Params } from '@/interfaces';
import { EntityImage, MyTab, PageLayout } from '@/components';
import { users } from '@/utils/mock/userData';

export default function UserDetailsPage() {
  const { id } = useParams<Params>();
  const { getLastSegment } = useRouting();
  const activeTab = getLastSegment();
  const tabKey = activeTab == id ? '' : activeTab;
  return (
    <PageLayout
      title={{
        moduleName: 'Users',
        pageName: 'Profile',
      }}
    >
      <div className="flex flex-col gap-4">
        <UserProfileDetail user={users[0]} />
        <div>
          <MyTab
            isFullWidth
            control="routing"
            tabs={[
              {
                key: '',
                label: 'Overview',
              },
              {
                key: 'tasks',
                label: 'Tasks',
              },
              {
                key: 'notes-reviews',
                label: 'Notes & Reviews',
              },
              {
                key: 'documents-downloads',
                label: 'Documents & Downloads',
              },
              {
                key: 'access-activity',
                label: 'Access & Activity',
              },
            ]}
            activeTab={tabKey}
          />
        </div>
        <Outlet />
      </div>
    </PageLayout>
  );
}

function UserProfileDetail({ user }: { user: Partial<IUser> }) {
  return (
    <div className="h-auto bg-white">
      <div className="relative">
        <img
          src={user?.background_image}
          className="max-h-48 w-full object-cover"
          alt="Background"
        />

        <div className="absolute top-3 right-3 bg-[#3454d1] p-2 text-sm text-white">
          {user?.designation}
        </div>

        <div className="absolute -bottom-16 left-6 rounded-md bg-white p-2 shadow-md">
          <EntityImage
            fullName={user?.full_name}
            profile={user?.photo}
            size="extralarge"
          />
        </div>
      </div>

      <div className="flex justify-evenly py-2">
        <div className="flex flex-col gap-1">
          <span className="text-lg font-semibold">{user?.full_name}</span>
          <span className="text-text-secondary text-sm">{user?.user_name}</span>
          <span className="text-text-secondary text-xs">
            last active on 21 August 2023
          </span>
        </div>
        <div className="space-y-1 text-xs">
          <div>
            <div className="text-text-secondary">Email:</div>
            <span className="">{user?.email}</span>
          </div>
          <div>
            <div className="text-text-secondary">Phone:</div>
            <span>{user?.phone}</span>
          </div>
        </div>

        <div className="space-y-1 text-xs">
          <div>
            <div className="text-text-secondary">language:</div>
            <span>{user?.language?.join(', ')}</span>
          </div>
          <div>
            <div className="text-text-secondary">Address</div>
            <span>{user?.address}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-1 px-6 py-2">
        <span className="text-sm">About</span>
        <span className="text-text-secondary text-justify text-xs">
          {user?.description}
        </span>
      </div>
    </div>
  );
}
