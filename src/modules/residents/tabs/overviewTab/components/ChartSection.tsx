import { MyButton } from '@/components';
import { Charts } from '@/constants';
import { AppIcon, Chart } from '@/interfaces';
import { getIconsHandler } from '@/utils';
import React, { useState } from 'react';

export default function ChartSection() {
  const [selectedChart, setCharts] = useState<Chart[]>([
    Chart.ABBEY,
    Chart.BOWEL,
    Chart.FLUID_BALANCE,
    Chart.FLUID_INTAKE,
  ]);
  const maxCount = 6;
  const rowCount = selectedChart?.length > 3 ? 2 : 1;
  return (
    <div className="overflow-hidden rounded-md bg-white">
      <div className="border-layout-border flex items-center justify-between border-b p-3">
        <span className="text-sm font-medium">Charts</span>
        <div className="flex items-center gap-2">
          <MyButton
            name="Edit"
            variant="text"
            size="small"
            iconType={AppIcon.EDIT}
          />
        </div>
      </div>
      {/* sections */}
      <div className="grid grid-cols-3 gap-3 p-3">
        {selectedChart?.map((e, key) => {
          const details = Charts.find((c) => c?.key == e);
          const Icon = getIconsHandler(details?.icon);
          return (
            <div
              key={key}
              className="border-layout-border flex min-h-[80px] w-full flex-col items-center justify-center gap-2 rounded-md border p-2"
            >
              <Icon />
              <span className="text-sm font-medium">{details?.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
