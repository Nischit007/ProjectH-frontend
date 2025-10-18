import { useMemo, useRef, useState } from 'react';

import { MyButton, MyTab, PageLayout } from '@/components';
import {
  AppIcon,
  Chart,
  FormType,
  type ReportFilterInterface,
  ReportFilterModule,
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

import { FilterComponent } from '../components';
import { IncidentTab, NoteTab, FormTab, TaskTab } from '../tabs';
import { useReactToPrint } from 'react-to-print';

export default function ReportPage() {
  const [selectedFilter, setFilter] = useState<ReportFilterInterface>();
  const [activeTab, setActiveTab] = useState<
    ReportFilterModule | Chart | FormType
  >();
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
        case ReportFilterModule.INCIDENT:
          tabs.push({
            label: 'Incident',
            value: ReportFilterModule.INCIDENT,
          });
          break;
        case ReportFilterModule.NOTE:
          tabs.push({
            label: 'Note',
            value: ReportFilterModule.NOTE,
          });
          break;
        case ReportFilterModule.TASK:
          tabs.push({
            label: 'Task',
            value: ReportFilterModule.TASK,
          });
          break;
        case ReportFilterModule.CHART:
          selectedFilter?.charts?.map((e) => {
            const chartDetails = Charts?.find((_e) => _e?.key == e);
            tabs.push({
              label: chartDetails?.name || 'N/A',
              value: chartDetails?.key || e,
            });
          });
          break;
        case ReportFilterModule.FORM:
          tabs.push({
            label: 'Form',
            value: ReportFilterModule.FORM,
          });
          break;
      }
    });
    return tabs;
  }, [selectedFilter]);

  const listQuery = convertFilterToListQuery(selectedFilter);

  const RenderComponent = (() => {
    switch (activeTab) {
      case ReportFilterModule.INCIDENT:
        return <IncidentTab query={selectedFilter} />;
      case ReportFilterModule.NOTE:
        return <NoteTab query={selectedFilter} />;
      case ReportFilterModule.FORM:
        return <FormTab query={selectedFilter} />;
      case ReportFilterModule.TASK:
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
        <FilterComponent onSubmit={(values) => setFilter(values)} />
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
