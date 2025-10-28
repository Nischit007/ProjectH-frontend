import { useParams } from 'react-router';

import { AppIcon, AsyncState, type IUser, type Params } from '@/interfaces';
import {
  EntityImage,
  MyTab,
  NameValueComponent,
  PageLayout,
  RenderImage,
} from '@/components';
import { dateFormatter, getIconsHandler, UserDesignationLabels } from '@/utils';
import { useUserApi } from '@/apiHooks';
import { useEffect, useState } from 'react';
import { OverViewTab } from '../tabs';

export default function UserDetailsPage() {
  const { id } = useParams<Params>();
  const { details, getDetailsHandler, detailsState } = useUserApi();
  const [activeTab, setActiveTab] = useState('overview');

  const RenderedTab = () => {
    switch (activeTab) {
      case 'overview':
        return <OverViewTab />;

      default:
        return (
          <div className="text-text-secondary text-center text-sm">
            <span>Coming soon...</span>
          </div>
        );
    }
  };

  useEffect(() => {
    if (!id) return;
    getDetailsHandler(id);
  }, [id]);
  return (
    <PageLayout
      title={{
        moduleName: 'Users',
        pageName: 'Profile',
      }}
    >
      {detailsState === AsyncState.LOADING ? (
        <div className="text-text-secondary text-center text-sm">
          Loading...
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <UserProfileDetail user={details} />
          <div>
            <MyTab
              isFullWidth
              tabs={[
                {
                  key: 'overview',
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
              setActiveTab={(value) => setActiveTab(value)}
              activeTab={activeTab}
            />
            {RenderedTab()}
          </div>
        </div>
      )}
    </PageLayout>
  );
}

function UserProfileDetail({ user }: { user: Partial<IUser> }) {
  const TimeIcon = getIconsHandler(AppIcon.TIME);
  return (
    <div className="h-auto bg-white">
      <div className="relative min-h-48 bg-gray-50">
        {user?.cover_photo && (
          <RenderImage
            className="max-h-48 w-full rounded-t-md object-cover"
            file={user?.cover_photo}
          />
        )}

        <div className="absolute top-3 right-3 bg-[#3454d1] p-2 text-sm text-white">
          {user?.designation
            ? UserDesignationLabels[user?.designation]
            : 'Admin'}
        </div>
      </div>
      <div className="flex flex-col gap-4 p-4 pt-2">
        <div className="grid grid-cols-4">
          <div className="col-span-2 flex items-start gap-2">
            <div className="z-10 mt-[-80px] bg-white p-2">
              <EntityImage
                fullName={user?.full_name}
                profile={user?.profile_photo}
                size="extralarge"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-semibold">{user?.full_name}</span>
              <span className="text-text-secondary text-sm font-medium uppercase">
                #{user?.username}
              </span>
              <div className="flex items-center gap-2 text-sm">
                <TimeIcon className="text-text-secondary text-xl" />
                <span className="text-text-secondary font-light">
                  created at{' '}
                  {dateFormatter(user?.created_at, { showTime: true })}
                </span>
              </div>
            </div>
          </div>
          <div className="col-span-2 grid grid-cols-2 gap-2">
            <NameValueComponent label="Email:" value={user?.email || 'N/A'} />
            <NameValueComponent label="Phone:" value={user?.contact || 'N/A'} />
            <NameValueComponent
              label="language:"
              value={user?.languages?.join(', ') || 'N/A'}
            />
            <NameValueComponent
              label="Employment Type:"
              value={user?.employment_type || 'N/A'}
            />
          </div>
        </div>
        {user?.description && (
          <div className="flex flex-col gap-1">
            <span className="text-base font-medium">About</span>
            <span className="text-text-secondary text-justify text-sm">
              {user?.description || 'N/A'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
