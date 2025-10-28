import React from 'react';
import { Dropdown, type MenuProps } from 'antd';

import { AppIcon } from '@/interfaces';
import { getIconsHandler, UserDesignationLabels } from '@/utils';
import { useAuthorizationApi } from '@/apiHooks';
import { EntityImage } from '@/components/ui';
import { useAuthorization } from '@/hooks';

export default function UserProfile() {
  const Logout = getIconsHandler(AppIcon.LOGOUT);
  const { logoutHandler } = useAuthorizationApi();
  const { profile, isSuperAdmin } = useAuthorization();
  const tenantInfo = profile?.tenant;
  const profileMenuItems = [
    {
      label: (
        <span className="flex items-center gap-2 py-1 text-sm">
          <Logout size={16} />
          Logout
        </span>
      ),
      onClick: () => logoutHandler(),
      showDividerBefore: false,
    },
  ];

  return (
    <div className="flex items-center gap-3">
      {!isSuperAdmin && (
        <div className="border-layout-border flex min-w-[150px] cursor-default items-center gap-2 rounded-sm border px-3">
          <EntityImage
            fullName={profile?.tenant?.name}
            profile={profile?.tenant?.logo}
            size="small"
          />
          <div className="flex flex-col">
            <span className="text-sm font-medium">{tenantInfo?.name}</span>
            <span className="text-text-secondary text-xs">Tenant</span>
          </div>
        </div>
      )}
      <UserProfileMenu menu={profileMenuItems} />
    </div>
  );
}

interface UserProfileMenuProps {
  menu: {
    label: React.ReactNode;
    hide?: boolean;
    onClick: () => void;
  }[];
}

export function UserProfileMenu({ menu }: UserProfileMenuProps) {
  const { profile } = useAuthorization();
  const items: MenuProps['items'] = [
    {
      key: 'user-info',
      label: (
        <div className="flex cursor-default flex-col gap-2">
          <div className="flex items-center gap-4">
            <EntityImage
              fullName={profile?.full_name}
              profile={profile?.profile_photo}
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-text-primary text-sm font-medium">
                  {profile?.full_name}
                </span>
                <span className="rounded-sm bg-[#cbf5dd] px-2 py-0.5 text-xs font-medium text-[#41dc86]">
                  {profile?.designation
                    ? UserDesignationLabels[profile?.designation]
                    : 'Admin'}
                </span>
              </div>
              <span className="text-text-secondary text-xs">
                {profile?.username}
              </span>
            </div>
          </div>
        </div>
      ),
    },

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
        <EntityImage
          fullName={profile?.full_name}
          profile={profile?.profile_photo}
        />
      </button>
    </Dropdown>
  );
}
