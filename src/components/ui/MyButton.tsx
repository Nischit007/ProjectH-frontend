import React from 'react';
import type { ButtonProps } from 'antd';
import { Button } from 'antd';
import { getIconsHandler } from '@/utils';
import { AppIconType } from '@/interfaces';

interface IProps extends ButtonProps {
  iconType?: AppIconType;
}
function MyButton({ name, variant, iconType, iconPosition, ...props }: IProps) {
  const Icon = getIconsHandler(iconType);
  return (
    <Button
      {...props}
      color={props?.color || 'primary'}
      name={name}
      iconPosition={iconPosition || 'start'}
      size={props?.size || 'middle'}
      variant={variant || 'solid'}
      disabled={props?.disabled}
      icon={iconType && <Icon />}
    >
      {name}
    </Button>
  );
}

export default MyButton;
