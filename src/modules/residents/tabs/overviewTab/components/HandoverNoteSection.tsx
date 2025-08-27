import { MyButton } from '@/components';
import { AppIcon } from '@/interfaces';
import { dateFormatter } from '@/utils';
import React from 'react';

export default function HandoverNoteSection() {
  return (
    <div className="overflow-hidden rounded-md bg-white">
      <div className="border-layout-border flex items-center justify-between border-b p-3">
        <span className="text-sm font-medium">Hand Over Notes</span>
        <div className="flex items-center gap-2">
          <MyButton
            name="Timeline"
            variant="text"
            size="small"
            iconType={AppIcon.TIMELINE}
          />
          <MyButton
            name="Edit"
            variant="text"
            size="small"
            iconType={AppIcon.EDIT}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 p-3">
        <div className="rounded-md bg-gray-100 p-3 text-sm">
          Resident appeared confused during dinner. Attempted to exit dining
          room multiple times, asking for deceased family member.
        </div>
        <div className="text-text-secondary text-right text-xs">
          last update on {dateFormatter(new Date(), { showTime: true })}
        </div>
      </div>
    </div>
  );
}
