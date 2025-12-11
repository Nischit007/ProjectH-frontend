import { useEffect } from 'react';
import { useParams } from 'react-router';

import { FormType, Params } from '@/interfaces';
import {
  useAlertApi,
  useCarePlanApi,
  useResidentApi,
  useResidentHandoverApi,
  useResidentPreferenceApi,
  useTaskApi,
} from '@/apiHooks';
import {
  AboutSection,
  ChartSection,
  HandoverNoteSection,
  ResidentInformationSection,
  RecentScreenSection,
  TaskSection,
  AlertSection,
} from './components';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { ResidentActions } from '@/store';
import { AISummaryModal } from '@/contents/ai';
import { VoiceCommandModal } from '@/contents/voice';

export default function OverviewTab() {
  const { id } = useParams<Params>();

  const PAGE_ID = `resident_page_${id}`;

  const lastLoadedId = useAppSelector((state) => state.resident.lastLoadedId);
  const { details: residentDetails } = useResidentApi();
  const dispatch = useAppDispatch();
  const { getListHander, details } = useCarePlanApi();
  const { getQuickChartPositionHander, getRecentScreenHandler } =
    useResidentPreferenceApi();
  const { getListHandler: getAlertHandler } = useAlertApi();
  const { getCurrentHandoverHander } = useResidentHandoverApi();
  const { getListHander: getTaskListHandler } = useTaskApi();
  useEffect(() => {
    if (!id) return;
    (async () => {
      // if (lastLoadedId == PAGE_ID) return;
      await Promise.all([
        getListHander(id, FormType.ADMISSION_AND_INTAKE),
        getListHander(id, FormType.ABOUT_ME_ASSESSMENT),
        getAlertHandler(id),
        getQuickChartPositionHander(id),
        getRecentScreenHandler(id),
        getTaskListHandler({
          resident_id: id,
        }),
        getCurrentHandoverHander(id),
      ]);
      dispatch(ResidentActions.setLastLoadedId(PAGE_ID));
    })();
  }, [id, lastLoadedId, PAGE_ID]);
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
          <RecentScreenSection resident={residentDetails} />
          <div className="flex gap-2">
            {residentDetails && <AISummaryModal resident={residentDetails} />}
            {residentDetails && (
              <VoiceCommandModal resident={residentDetails} />
            )}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <HandoverNoteSection resident_id={residentDetails?.id} />
          <ChartSection resident={residentDetails} />
          <TaskSection />
        </div>
      </div>
    </div>
  );
}
