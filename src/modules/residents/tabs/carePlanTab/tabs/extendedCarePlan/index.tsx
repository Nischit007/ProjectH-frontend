import { useCarePlanApi } from '@/apiHooks';
import { useEffect } from 'react';
import { AsyncState, FormType, type IResident } from '@/interfaces';

import MobilityTransferPage from './MobilityTransfer';
import SelfAdministrationPage from './SelfAdministration';
import BehaviourSupportPlan from './BehaviourSupportPlan';
import AboutMeAssessment from './AboutMeAssessment';

export default function Index({ resident }: { resident: IResident }) {
  const { getListHander, state, details } = useCarePlanApi();
  useEffect(() => {
    (async () => {
      if (!resident?.id) return;
      await Promise.all([
        getListHander(resident?.id, FormType.MOBILITY_AND_TRANSFER_ASSESSMENT),
        getListHander(resident?.id, FormType.BEHAVIOUR_SUPPORT_PLAN),
        getListHander(resident?.id, FormType.SELF_ADMINISTRATION_OF_MEDICATION),
        getListHander(resident?.id, FormType.ABOUT_ME_ASSESSMENT),
        getListHander(resident?.id, FormType.ADMISSION_AND_INTAKE),
      ]);
    })();
  }, [resident]);
  if (state === AsyncState.LOADING) {
    return <div className="text-center text-sm">Loading...</div>;
  }
  return (
    <div className="flex flex-col gap-2">
      <AboutMeAssessment data={details[FormType.ABOUT_ME_ASSESSMENT]} />
      <MobilityTransferPage
        data={details[FormType.MOBILITY_AND_TRANSFER_ASSESSMENT]}
      />
      <SelfAdministrationPage
        data={details[FormType.SELF_ADMINISTRATION_OF_MEDICATION]}
      />
      <BehaviourSupportPlan data={details[FormType.BEHAVIOUR_SUPPORT_PLAN]} />
    </div>
  );
}
