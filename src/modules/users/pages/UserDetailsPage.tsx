import { useParams, Outlet } from 'react-router';

import { useRouting } from '@/hooks';
import { AppIcon, type IUser, type Params } from '@/interfaces';
import {
  EntityImage,
  MyTab,
  NameValueComponent,
  PageLayout,
} from '@/components';
import { users } from '@/utils/mock/userData';
import { dateFormatter, getIconsHandler } from '@/utils';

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
          <Outlet />
        </div>
      </div>
    </PageLayout>
  );
}

function UserProfileDetail({ user }: { user: Partial<IUser> }) {
  const TimeIcon = getIconsHandler(AppIcon.TIME);
  return (
    <div className="h-auto bg-white">
      <div className="relative min-h-48 bg-gray-50">
        {user?.coverPhoto && (
          <img
            src={user?.coverPhoto}
            className="max-h-48 w-full object-cover"
            alt="Background"
          />
        )}

        <div className="absolute top-3 right-3 bg-[#3454d1] p-2 text-sm text-white">
          {user?.designations}
        </div>
      </div>
      <div className="flex flex-col gap-4 p-4 pt-2">
        <div className="grid grid-cols-4">
          <div className="col-span-2 flex items-start gap-2">
            <div className="z-10 mt-[-80px] bg-white p-2">
              <EntityImage
                fullName={user?.fullName}
                profile={user?.profilePhoto}
                size="extralarge"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-semibold">{user?.fullName}</span>
              <span className="text-text-secondary text-sm font-medium uppercase">
                #{user?.username}
              </span>
              <div className="flex items-center gap-2 text-sm">
                <TimeIcon className="text-text-secondary text-xl" />
                <span className="text-text-secondary font-light">
                  last active on {dateFormatter(new Date(), { showTime: true })}
                </span>
              </div>
            </div>
          </div>
          <div className="col-span-2 grid grid-cols-2 gap-2">
            <NameValueComponent label="Email:" value={user?.email || 'N/A'} />
            <NameValueComponent
              label="Phone:"
              value={user?.phoneNumber || 'N/A'}
            />
            <NameValueComponent
              label="language:"
              value={user?.language || 'N/A'}
            />
            <NameValueComponent
              label="language:"
              value={user?.language || 'N/A'}
            />
          </div>
        </div>
        {user?.description && (
          <div className="flex flex-col gap-1">
            <span className="text-base font-medium">About</span>
            <span className="text-text-secondary text-justify text-sm">
              {user?.description}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
