import { useState } from 'react';
import { useParams } from 'react-router';

import { MyTab } from '@/components';
import { Charts } from '@/constants';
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
} from '@/contents/chart';
import { Chart, Params, type ListQuery } from '@/interfaces';

export default function ChartTab() {
  const [activeChart, setChart] = useState(Chart.ABBEY);
  const { id: resident_id } = useParams<Params>();

  const query = {
    resident_id,
  } as ListQuery;

  const ActiveChart = (() => {
    switch (activeChart) {
      case Chart.BOWEL:
        return <BowelChart query={query} />;
      case Chart.VITAL_SIGN:
        return <VitalSign query={query} />;
      case Chart.WOUND:
        return <WoundChart query={query} />;
      case Chart.FOOD_FLUIDS:
        return <FoodFluidChart query={query} />;
      case Chart.ABBEY:
        return <AbbeyPain query={query} />;
      case Chart.FLUID_INTAKE:
        return <FluidIntakeChart query={query} />;
      case Chart.NEUROLOGICAL:
        return <NeurologicalChart query={query} />;
      case Chart.FLUID_BALANCE:
        return <FluidBalanceChart query={query} />;
      default:
        return <></>;
    }
  })();

  return (
    <div className="hide-scrollbar grid h-full grid-cols-[220px_1fr] gap-2 overflow-scroll">
      <div className="hide-scrollbar h-full overflow-y-scroll rounded-md bg-white pt-2">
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
      <div className="hide-scrollbar h-full overflow-scroll rounded-md bg-white">
        {ActiveChart}
      </div>
    </div>
  );
}
