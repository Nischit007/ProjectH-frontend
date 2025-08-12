import { Dropdown, type MenuProps } from 'antd';
import { type ReactNode } from 'react';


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

  const items: MenuProps['items'] = [
    {
      key: 'user-info',
      label: (
        <div className="flex flex-col gap-2">
         <div className='flex items-center gap-4'>
          <img src={profile} alt='User Profile' className='w-10 h-10 rounded-full object-cover'/>
          <div>
          <div className='flex items-center gap-2'>
            <span className="font-medium text-sm text-text-primary">{name}</span>
            <span className="text-xs text-[#41dc86] px-2 py-0.5 bg-[#cbf5dd] rounded-sm font-medium">{designation}</span>
          </div>
          <span className="text-xs text-text-secondary ">{email}</span>
          </div>
         </div>
        </div>
      ),
      disabled: true,
    },
    {type: 'divider'},
    ...menu.flatMap((item, idx) => {
      const menuItem = {
        key: idx,
        label: item.label,
        onClick: item.onClick,
        className: '!py-2', 
      };

      // Adding divider before Logout if `showDividerBefore` is true
      if ('showDividerBefore' in item && item.showDividerBefore) {
        return [
          { type: 'divider' as const, key: `divider-${idx}` },
          menuItem,
        ];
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
      <img
        src={profile}
        alt="User Avatar"
        className="w-10 h-10 rounded-full cursor-pointer object-cover"
      />
    </Dropdown>
  );
}
