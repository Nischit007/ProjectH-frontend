import { useState } from 'react';
import { Segmented } from 'antd';

import { EvaluteTab, ExtendedCarePlan } from './tabs';

type TabOption = 'extented_care_plan' | 'evaluate';

export default function CareplanTab() {
  const [selectedTab, setSelectedTab] =
    useState<TabOption>('extented_care_plan');

  return (
    <div className="flex h-full w-full flex-col bg-white p-4">
      <div className="flex-shrink-0">
        <Segmented
          value={selectedTab}
          style={{ marginBottom: 16, padding: 8 }}
          onChange={(value) => setSelectedTab(value as TabOption)}
          options={[
            { label: 'Extended Care Plan', value: 'extented_care_plan' },
            { label: 'Evaluate', value: 'evaluate' },
          ]}
        />
      </div>

      <div className="flex-1 overflow-auto">
        {selectedTab === 'extented_care_plan' ? (
          <ExtendedCarePlan />
        ) : (
          <EvaluteTab />
        )}
      </div>
    </div>
  );
}
