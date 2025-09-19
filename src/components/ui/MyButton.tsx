import React from 'react';
import type { ButtonProps } from 'antd';
import { Button } from 'antd';
import { getIconsHandler } from '@/utils';
import { AppIcon } from '@/interfaces';

interface IProps extends ButtonProps {
  iconType?: AppIcon;
  isRounded?: boolean; // applied full border radius
}
function MyButton({
  name,
  variant,
  iconType,
  iconPosition,
  isRounded,
  ...props
}: IProps) {
  const Icon = getIconsHandler(iconType);
  return (
    <Button
      {...props}
      color={props?.color || 'default'}
      name={name}
      style={{
        ...(isRounded ? { borderRadius: '1000px' } : {}),
        ...props?.style,
      }}
      htmlType={props?.htmlType}
      iconPosition={iconPosition || 'start'}
      size={props?.size || 'large'}
      variant={variant || 'solid'}
      disabled={props?.disabled}
      icon={iconType && <Icon />}
    >
      {name}
    </Button>
  );
}

export default MyButton;
