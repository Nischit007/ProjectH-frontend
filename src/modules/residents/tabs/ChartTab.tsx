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
  FluidIntakeChart,
  FluidBalanceChart,
  NeurologicalChart,
  FoodFluidChart,
} from '../charts';
import { useAppSelector } from '@/hooks';

export default function ChartTab() {
  const [activeChart, setChart] = useState(Chart.WOUND);
  const {
    resident: { details },
  } = useAppSelector((state) => state.resident);

  const ActiveChart = (() => {
    switch (activeChart) {
      case Chart.BOWEL:
        return <BowelChart resident={details} />;
      case Chart.VITAL_SIGN:
        return <VitalSign resident={details} />;
      case Chart.WOUND:
        return <WoundChart resident={details} />;
      case Chart.FOOD_FLUIDS:
        return <FoodFluidChart resident={details} />;
      case Chart.ABBEY:
        return <AbbeyPain resident={details} />;
      case Chart.FLUID_INTAKE:
        return <FluidIntakeChart resident={details} />;
      case Chart.NEUROLOGICAL:
        return <NeurologicalChart resident={details} />;
      case Chart.FLUID_BALANCE:
        return <FluidBalanceChart resident={details} />;
      default:
        return <></>;
    }
  })();

  return (
    <div className="hide-scrollbar grid h-full grid-cols-[220px_1fr] gap-2 overflow-scroll">
      <div className="hide-scrollbar h-full overflow-y-scroll bg-white">
        <MyTab
          tabPosition="left"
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
      </div>
      <div className="hide-scrollbar overflow-scroll">{ActiveChart}</div>
    </div>
  );
}
