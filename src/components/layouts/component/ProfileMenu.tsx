import React from 'react';
import { Dropdown, type MenuProps } from 'antd';

import { AppIcon } from '@/interfaces';
import { getIconsHandler } from '@/utils';
import { useAuthorizationApi } from '@/apiHooks';
import { useAppSelector } from '@/hooks';
import { EntityImage } from '@/components/ui';

export default function UserProfile() {
  const Setting = getIconsHandler(AppIcon.SETTING);
  const Logout = getIconsHandler(AppIcon.LOGOUT);
  const ProfileIcon = getIconsHandler(AppIcon.PROFILE);
  const { logoutHandler } = useAuthorizationApi();
  const profile = useAppSelector((state) => state?.app?.profile);

  const profileDetails = {
    full_name: profile?.full_name,
    designation: profile?.type || '',
    photo: profile?.profile_photo,
    email: profile?.username,
  };

  const profileMenuItems = [
    {
      label: (
        <span className="flex items-center gap-2 py-1 text-sm">
          <ProfileIcon size={16} />
          Profile Details
        </span>
      ),
      onClick: () => {},
    },

    {
      label: (
        <span className="flex items-center gap-2 py-1 text-sm">
          <Setting size={16} />
          Account Settings
        </span>
      ),
      onClick: () => console.log('Settings clicked'),
    },

    {
      label: (
        <span className="flex items-center gap-2 py-1 text-sm">
          <Logout size={16} />
          Logout
        </span>
      ),
      onClick: () => logoutHandler(),
      showDividerBefore: true,
    },
  ];

  return (
    <UserProfileMenu
      name={profileDetails?.full_name || ''}
      email={profileDetails?.email || ''}
      designation={profileDetails?.designation || ''}
      profile={profileDetails?.photo}
      menu={profileMenuItems}
    />
  );
}

interface UserProfileMenuProps {
  name: string;
  email: string;
  designation: string;
  profile?: string;
  menu: {
    label: React.ReactNode;
    hide?: boolean;
    onClick: () => void;
  }[];
}

export function UserProfileMenu({
  name,
  email,
  profile,
  designation,
  menu,
}: UserProfileMenuProps) {
  const items: MenuProps['items'] = [
    {
      key: 'user-info',
      label: (
        <div className="flex cursor-default flex-col gap-2">
          <div className="flex items-center gap-4">
            <EntityImage fullName={name} profile={profile} />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-text-primary text-sm font-medium">
                  {name}
                </span>
                <span className="rounded-sm bg-[#cbf5dd] px-2 py-0.5 text-xs font-medium text-[#41dc86]">
                  {designation}
                </span>
              </div>
              <span className="text-text-secondary text-xs">{email}</span>
            </div>
          </div>
        </div>
      ),
    },
    { type: 'divider' },
    ...menu.flatMap((item, idx) => {
      const menuItem = {
        key: idx,
        label: item.label,
        onClick: item.onClick,
        className: 'py-2',
      };

      // Adding divider before Logout if `showDividerBefore` is true
      if ('showDividerBefore' in item && item.showDividerBefore) {
        return [{ type: 'divider' as const, key: `divider-${idx}` }, menuItem];
      }

      return menuItem;
    }),
  ];

  return (
    <Dropdown
      overlayClassName="min-w-[200px]"
      arrow
      trigger={['hover']}
      menu={{ items }}
    >
      <button>
        <EntityImage fullName={name} profile={profile} />
      </button>
      {/* <img
        src={profile}
        alt="User Avatar"
        className="h-10 w-10 cursor-pointer rounded-full object-cover"
      /> */}
    </Dropdown>
  );
}
