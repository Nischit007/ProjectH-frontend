import React, { useState } from 'react';

import { AppIcon } from '@/interfaces';
import { getIconsHandler } from '@/utils';

interface MyFormWrapperProps {
  children: React.ReactNode;
  title: string;
}
export default function MyFormWrapper({ children, title }: MyFormWrapperProps) {
  const [isOpen, setOpen] = useState(true);
  const DownArrow = getIconsHandler(AppIcon.DOWN);
  const UpArrow = getIconsHandler(AppIcon.UP);

  return (
    <div className="flex flex-col gap-2">
      <div
        className="bg-brand-blue flex cursor-pointer items-center gap-2 rounded-md p-2 px-4 text-white"
        onClick={() => setOpen((e) => !e)}
      >
        <div className="text-sm">{!isOpen ? <DownArrow /> : <UpArrow />} </div>
        <span className="font-sm text-sm">{title}</span>
      </div>
      {isOpen && <div className="rounded-md bg-gray-50 p-4">{children}</div>}
    </div>
  );
}
