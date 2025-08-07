import { Dropdown, type ButtonProps, type MenuProps } from 'antd';

import { AppIcon } from '@/interfaces';

import MyButton from './MyButton';

interface MoreOptionMenu {
  iconType?: AppIcon;
  size?: ButtonProps['size'];
  varient?: ButtonProps['variant'];
  menu: {
    label: string;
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
      overlayClassName="w-[120px]"
      arrow
      menu={{
        items: menu?.map((e, key) => ({
          key: key,
          label: e?.label,
          onClick: typeof e?.onClick == 'function' ? e?.onClick() : undefined,
        })) as MenuProps['items'],
      }}
    >
      <MyButton
        iconType={iconType}
        isRounded
        variant={varient || 'outlined'}
        size={size || 'middle'}
      />
    </Dropdown>
  );
}
