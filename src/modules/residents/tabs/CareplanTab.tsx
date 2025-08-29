import { useState } from 'react';
import { Segmented } from 'antd';

import CareplanEvaluationPage from '../careplan/evaluate';
import MobilityTransferPage from '../careplan/extendedCarePlan/pages/MobilityTransferPage';
import SelfAdministrationPage from '../careplan/extendedCarePlan/pages/SelfAdministrationPage';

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
          <div className="space-y-4">
            <MobilityTransferPage />
            <SelfAdministrationPage />
          </div>
        ) : (
          <CareplanEvaluationPage />
        )}
      </div>
    </div>
  );
}
