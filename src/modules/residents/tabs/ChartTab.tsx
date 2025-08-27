import { useState } from 'react';

import { MyTab } from '@/components';
import { Charts } from '@/constants';
import { Chart } from '@/interfaces';
import { getIconsHandler } from '@/utils';
import {
  BowelChart,
  VitalSign,
  WoundChart,
  AbbeyPain,
  FluidBalanceChart,
  NeurologicalChart,
} from '../charts';

export default function ChartTab() {
  const [activeChart, setChart] = useState(Chart.WOUND);

  const ActiveChart = (() => {
    switch (activeChart) {
      case Chart.BOWEL:
        return <BowelChart />;
      case Chart.VITAL_SIGN:
        return <VitalSign />;
      case Chart.WOUND:
        return <WoundChart />;
      case Chart.NEUROLOGICAL:
        return <NeurologicalChart />;
      case Chart.ABBEY:
        return <AbbeyPain />;
      case Chart.FLUID_BALANCE:
        return <FluidBalanceChart />;
    }
  })();

  return (
    <div className="hide-scrollbar flex h-full flex-col overflow-scroll">
      <MyTab
        size="middle"
        setActiveTab={(active: any) => setChart(active)}
        activeTab={activeChart}
        tabs={Charts.map((e) => {
          const Icon = getIconsHandler(e?.icon);
          return {
            key: e?.key,
            label: e?.name,
            icon: <Icon />,
          };
        })}
      />
      {ActiveChart}
    </div>
  );
}
