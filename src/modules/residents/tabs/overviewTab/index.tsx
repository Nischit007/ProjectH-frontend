import { useEffect } from 'react';
import { useParams, type Params } from 'react-router';

import { FormType } from '@/interfaces';
import { useCarePlanApi, useResidentApi } from '@/apiHooks';
import {
  AboutSection,
  ChartSection,
  HandoverNoteSection,
  ResidentInformationSection,
  RecentScreenSection,
  TaskSection,
  AlertSection,
} from './components';

export default function OverviewTab() {
  const { id } = useParams<Params>();

  const { details: residentDetails } = useResidentApi();
  const { getListHander, details } = useCarePlanApi();
  useEffect(() => {
    if (!id) return;
    (async () => {
      await Promise.all([
        getListHander(id, FormType.ADMISSION_AND_INTAKE),
        getListHander(id, FormType.ABOUT_ME_ASSESSMENT),
      ]);
    })();
  }, [id]);
  const aboutMeDetails = details?.[FormType.ABOUT_ME_ASSESSMENT];
  const admissionDetails = details?.[FormType.ADMISSION_AND_INTAKE];

  return (
    <div className="hide-scrollbar grid h-full grid-cols-[400px_auto] gap-4 overflow-scroll">
      {/* information section */}
      <ResidentInformationSection
        residentDetails={residentDetails}
        admissionForm={admissionDetails}
      />
      <div className="hide-scrollbar grid grid-cols-2 gap-4 overflow-scroll">
        <div className="flex flex-col gap-4">
          <AboutSection aboutDetails={aboutMeDetails} />
          <AlertSection />
          <RecentScreenSection />
        </div>
        <div className="flex flex-col gap-4">
          <HandoverNoteSection />
          <ChartSection />
          <TaskSection />
        </div>
      </div>
    </div>
  );
}
