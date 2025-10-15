import { useMemo, useState } from 'react';

import { MyTab, PageLayout } from '@/components';
import type { Chart, FormType } from '@/interfaces';
import { Charts } from '@/constants';

import { FilterModule, type FilterInterface } from '../interface';
import { FilterComponent } from '../components';
import { IncidentTab, NoteTab, FormTab, TaskTab } from '../tabs';

export default function ReportPage() {
  const [selectedFilter, setFilter] = useState<FilterInterface>();
  const [activeTab, setActiveTab] = useState<FilterModule | Chart | FormType>();

  const TabOptions = useMemo(() => {
    const tabs: { label: string; value: string }[] = [];
    selectedFilter?.modules?.map((e) => {
      switch (e) {
        case FilterModule.INCIDENT:
          tabs.push({
            label: 'Incident',
            value: FilterModule.INCIDENT,
          });
          break;
        case FilterModule.NOTE:
          tabs.push({
            label: 'Note',
            value: FilterModule.NOTE,
          });
          break;
        case FilterModule.TASK:
          tabs.push({
            label: 'Task',
            value: FilterModule.TASK,
          });
          break;
        case FilterModule.CHART:
          selectedFilter?.charts?.map((e) => {
            const chartDetails = Charts?.find((_e) => _e?.key == e);
            tabs.push({
              label: chartDetails?.name || 'N/A',
              value: chartDetails?.key || e,
            });
          });
          break;
        case FilterModule.FORM:
          tabs.push({
            label: 'Form',
            value: FilterModule.FORM,
          });
          break;
      }
    });
    return tabs;
  }, [selectedFilter]);

  const RenderComponent = (() => {
    switch (activeTab) {
      case FilterModule.INCIDENT:
        return <IncidentTab query={selectedFilter} />;
      case FilterModule.NOTE:
        return <NoteTab query={selectedFilter} />;
      case FilterModule.FORM:
        return <FormTab query={selectedFilter} />;
      case FilterModule.TASK:
        return <TaskTab query={selectedFilter} />;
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
        {!!TabOptions?.length && (
          <MyTab
            isFullWidth
            setActiveTab={(value: any) => setActiveTab(value)}
            activeTab={activeTab as string}
            tabs={TabOptions?.map((e) => ({
              label: e?.label,
              key: e?.value,
            }))}
          />
        )}
        {activeTab && TabOptions?.length && (
          <div className="hide-scrollbar h-full w-full overflow-scroll">
            {RenderComponent}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
