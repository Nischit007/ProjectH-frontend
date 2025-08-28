import { FormType } from '@/interfaces';

import {
  AboutMeAssessmemnt,
  BarthelIndex,
  BehaviourSupportPlan,
  MobilityTransferAssessment,
  SelfAdministration,
  BradenScale,
  FallRiskAssessment,
  OralHealthAssessment,
  MiniNutritionAssessment,
  AdmissionIntake,
  DeMortonMobilityIndex,
  DeliriumScreening,
  ModifiedResident,
} from '../../forms';

export const FormRenders = (
  type: FormType,
  view?: {
    id: string;
  }
) => {
  switch (type) {
    case FormType.MOBILITY_AND_TRANSFER_ASSESSMENT:
      return <MobilityTransferAssessment />;
    case FormType.BEHAVIOUR_SUPPORT_PLAN:
      return <BehaviourSupportPlan />;
    case FormType.ABOUT_ME_ASSESSMENT:
      return <AboutMeAssessmemnt />;
    case FormType.SELF_ADMINISTRATION_OF_MEDICATION:
      return <SelfAdministration />;
    case FormType.THE_BARTHEL_INDEX:
      return <BarthelIndex />;
    case FormType.BRADEN_SCALE:
      return <BradenScale view={view} />;
    case FormType.FALL_RISK_ASSESSMENT_TOOL:
      return <FallRiskAssessment view={view} />;
    case FormType.ORAL_HEALTH_ASSESSMENT_TOOL:
      return <OralHealthAssessment />;
    case FormType.MINI_NUTRITIONAL_ASSESSMENT:
      return <MiniNutritionAssessment />;
    case FormType.ADMISSION_AND_INTAKE:
      return <AdmissionIntake />;
    case FormType.MODIFIED_RESIDENT_VERBAL_BRIEF_PAIN:
      return <ModifiedResident />;
    case FormType.DELIRIUM_SCREEN:
      return <DeliriumScreening view={view} />;
    case FormType.DE_MORTON_MOBILITY_INDEX:
      return <DeMortonMobilityIndex view={view} />;
    default:
      return <></>;
  }
};
