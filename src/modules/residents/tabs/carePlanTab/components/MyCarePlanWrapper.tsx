import React, { useState } from 'react';

import { AppIcon, type IUser } from '@/interfaces';
import { dateFormatter, getIconsHandler } from '@/utils';

interface MyCareplanProps {
  children: React.ReactNode;
  title: string;
  lastUpdate?: {
    user: Partial<IUser>;
    date: Date;
  };
}
export default function MyCareplanWrapper({
  children,
  title,
  lastUpdate,
}: MyCareplanProps) {
  const [isOpen, setOpen] = useState(false);
  const DownArrow = getIconsHandler(AppIcon.DOWN);
  const UpArrow = getIconsHandler(AppIcon.UP);

  return (
    <div className="flex h-auto flex-col gap-2">
      <div
        className="flex cursor-pointer items-center justify-between gap-2 bg-gray-100 p-2 px-4"
        onClick={() => setOpen((e) => !e)}
      >
        <span className="text-sm font-medium">{title}</span>
        <div className="flex items-center gap-2 text-sm">
          {lastUpdate?.date && (
            <div>
              Last update: {lastUpdate?.user?.full_name} on{' '}
              {dateFormatter(lastUpdate?.date, {
                showTime: true,
              })}
            </div>
          )}
          <div className="text-sm">{isOpen ? <DownArrow /> : <UpArrow />} </div>
        </div>
      </div>
      {isOpen && <div className="px-2">{children}</div>}
    </div>
  );
}
