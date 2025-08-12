import { Dropdown, type MenuProps } from 'antd';
import { useState, type ReactNode } from 'react';


interface UserProfileMenuProps {
  name: string;
  email: string;
  designation: string;
  profile: string;
  menu: {
    label: ReactNode;
    hide?: boolean;
    onClick: () => void;
  }[];
}

export default function UserProfileMenu({ name, email, profile, designation, menu }: UserProfileMenuProps) {
   const [imageLoadError, setImageLoadError] = useState(false);
  const items: MenuProps['items'] = [
    {
      key: 'user-info',
      label: (
        <div className="flex flex-col">
          <span className="font-medium text-sm text-text-primary">{name}</span>
          <span className="text-xs text-text-secondary ">{email}</span>
          <span className="text-xs text-text-secondary">{designation}</span>
        </div>
      ),
      disabled: true,
    },
    ...menu
      .filter((e) => !e?.hide)
      .map((e, idx) => ({
        key: idx,
        label: e.label,
        onClick: e.onClick,
      })),
  ];

  const showImagePlaceHolder = imageLoadError || !profile;

  return (
    <Dropdown
      overlayClassName="min-w-[200px]"
      arrow
      trigger={['hover']}
      menu={{ items }}
    >
      <img
        onError={() => setImageLoadError(true)}
        src={profile}
        alt="User Avatar"
        className="w-10 h-10 rounded-full cursor-pointer object-cover"
      />
    </Dropdown>
  );
}
