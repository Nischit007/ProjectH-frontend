import { useMemo, useRef, useState } from 'react';

import { MyButton, MyTab, PageLayout, FilterComponent } from '@/components';
import {
  AppIcon,
  Chart,
  FormType,
  type FilterInterface,
  SystemModule,
} from '@/interfaces';
import { Charts } from '@/constants';

import {
  AbbeyPain,
  BowelChart,
  FluidBalanceChart,
  FluidIntakeChart,
  FoodFluidChart,
  NeurologicalChart,
  VitalSign,
  WoundChart,
} from '@/contents/chart';
import { convertFilterToListQuery } from '@/utils';

import { IncidentTab, NoteTab, FormTab, TaskTab } from '../tabs';
import { useReactToPrint } from 'react-to-print';

export default function ReportPage() {
  const [selectedFilter, setFilter] = useState<FilterInterface>();
  const [activeTab, setActiveTab] = useState<SystemModule | Chart | FormType>();
  const contentRef = useRef<HTMLDivElement>(null);

  const printFn = useReactToPrint({
    contentRef,
    onAfterPrint() {
      console.log('Loged after print');
    },
    async onBeforePrint() {
      console.log('Logged berfore print');
    },
  });

  const TabOptions = useMemo(() => {
    const tabs: { label: string; value: string }[] = [];
    selectedFilter?.modules?.map((e) => {
      switch (e) {
        case SystemModule.INCIDENT:
          tabs.push({
            label: 'Incident',
            value: SystemModule.INCIDENT,
          });
          break;
        case SystemModule.NOTE:
          tabs.push({
            label: 'Note',
            value: SystemModule.NOTE,
          });
          break;
        case SystemModule.TASK:
          tabs.push({
            label: 'Task',
            value: SystemModule.TASK,
          });
          break;
        case SystemModule.CHART:
          selectedFilter?.charts?.map((e) => {
            const chartDetails = Charts?.find((_e) => _e?.key == e);
            tabs.push({
              label: chartDetails?.name || 'N/A',
              value: chartDetails?.key || e,
            });
          });
          break;
        case SystemModule.FORM:
          tabs.push({
            label: 'Form',
            value: SystemModule.FORM,
          });
          break;
      }
    });
    return tabs;
  }, [selectedFilter]);

  const listQuery = convertFilterToListQuery(selectedFilter);

  const RenderComponent = (() => {
    switch (activeTab) {
      case SystemModule.INCIDENT:
        return <IncidentTab query={selectedFilter} />;
      case SystemModule.NOTE:
        return <NoteTab query={selectedFilter} />;
      case SystemModule.FORM:
        return <FormTab query={selectedFilter} />;
      case SystemModule.TASK:
        return <TaskTab query={selectedFilter} />;
      case Chart.BOWEL:
        return (
          <BowelChart groupByResident hideCreateOption query={listQuery} />
        );
      case Chart.VITAL_SIGN:
        return <VitalSign groupByResident hideCreateOption query={listQuery} />;
      case Chart.WOUND:
        return (
          <WoundChart groupByResident hideCreateOption query={listQuery} />
        );
      case Chart.FOOD_FLUIDS:
        return (
          <FoodFluidChart groupByResident hideCreateOption query={listQuery} />
        );
      case Chart.ABBEY:
        return <AbbeyPain groupByResident hideCreateOption query={listQuery} />;
      case Chart.FLUID_INTAKE:
        return (
          <FluidIntakeChart
            groupByResident
            hideCreateOption
            query={listQuery}
          />
        );
      case Chart.NEUROLOGICAL:
        return (
          <NeurologicalChart
            groupByResident
            hideCreateOption
            query={listQuery}
          />
        );
      case Chart.FLUID_BALANCE:
        return (
          <FluidBalanceChart
            groupByResident
            hideCreateOption
            query={listQuery}
          />
        );
      default:
        return <></>;
    }
  })();

  return (
    <PageLayout
      title={{
        moduleName: 'Report',
        pageName: 'List',
      }}
      rightChildren={
        <FilterComponent
          filters={{
            charts: true,
            dateRange: true,
            floors: true,
            forms: true,
            modules: true,
            residents: true,
            room_no: true,
          }}
          onSubmit={(values) => setFilter(values)}
        />
      }
    >
      <div className="hide-scrollbar h-full overflow-scroll">
        {TabOptions?.length ? (
          <MyTab
            isFullWidth
            setActiveTab={(value: any) => setActiveTab(value)}
            activeTab={activeTab as string}
            tabs={TabOptions?.map((e) => ({
              label: e?.label,
              key: e?.value,
            }))}
          />
        ) : (
          <></>
        )}
        {activeTab && TabOptions?.length ? (
          <div className="flex w-full flex-col gap-2">
            <div className="flex justify-end">
              <MyButton
                iconType={AppIcon.PRINT}
                color="primary"
                size="middle"
                name="Print"
                onClick={() => printFn()}
              />
            </div>
            <div ref={contentRef}>{RenderComponent}</div>
          </div>
        ) : (
          <></>
        )}
      </div>
    </PageLayout>
  );
}
