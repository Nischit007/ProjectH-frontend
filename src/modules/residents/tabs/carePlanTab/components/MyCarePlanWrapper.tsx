import React, { useState } from 'react';

import { AppIcon } from '@/interfaces';
import { getIconsHandler } from '@/utils';

interface MyCareplanProps {
  children: React.ReactNode;
  title: string;
}
export default function MyCareplanWrapper({
  children,
  title,
}: MyCareplanProps) {
  const [isOpen, setOpen] = useState(true);
  const DownArrow = getIconsHandler(AppIcon.DOWN);
  const UpArrow = getIconsHandler(AppIcon.UP);

  return (
    <div className="flex h-auto flex-col gap-2">
      <div
        className="flex cursor-pointer items-center justify-between gap-2 bg-gray-100 p-2 px-4"
        onClick={() => setOpen((e) => !e)}
      >
        <span className="text-sm font-medium">{title}</span>
        <div className="text-sm">{isOpen ? <DownArrow /> : <UpArrow />} </div>
      </div>
      {isOpen && <div className="px-2">{children}</div>}
    </div>
  );
}
