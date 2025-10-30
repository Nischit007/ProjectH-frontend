import { Dropdown, type ButtonProps, type MenuProps } from 'antd';

import { AppIcon } from '@/interfaces';

import MyButton from './MyButton';

export interface MoreOptionMenu {
  iconType?: AppIcon;
  size?: ButtonProps['size'];
  varient?: ButtonProps['variant'];
  menu: {
    label: string;
    hide?: boolean;
    onClick: () => void;
  }[];
}

export default function MoreOptionMenu({
  iconType = AppIcon.HORIZONTAL_DOT,
  menu,
  varient,
  size,
}: MoreOptionMenu) {
  return (
    <Dropdown
      overlayClassName="w-[140px]"
      arrow
      menu={{
        items: menu
          ?.filter((e) => !e?.hide)
          ?.map((e, key) => ({
            key: key,
            label: e?.label,
            onClick: (_e) => {
              _e?.domEvent?.stopPropagation();
              typeof e?.onClick == 'function' ? e?.onClick() : undefined;
            },
          })) as MenuProps['items'],
      }}
    >
      <div>
        <MyButton
          iconType={iconType}
          isRounded
          variant={varient || 'outlined'}
          size={size || 'middle'}
        />
      </div>
    </Dropdown>
  );
}
