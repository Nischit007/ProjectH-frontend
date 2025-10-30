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
  AboutMeAssessmentFormik,
  AdmmissionIntakeFormik,
  BarthelIndexFormik,
  BehaviourSupportPlanFormik,
  BradenScaleFormik,
  DeMortonMobilityFormik,
  DeliriumScreeningFormik,
  FallRiskFormik,
  MiniNutritionalAssessmentFormik,
  MobilityTransferFormik,
  ModifiedResidentFormik,
  OralHealthAssessmentFormik,
  SelfAdministrationFormik,
} from './types';

export const FormRender = (type?: FormType, isViewMode: boolean = false) => {
  switch (type) {
    case FormType.MOBILITY_AND_TRANSFER_ASSESSMENT:
      return {
        formik: MobilityTransferFormik,
        component: <MobilityTransferAssessment isViewMode={isViewMode} />,
      };
    case FormType.BEHAVIOUR_SUPPORT_PLAN:
      return {
        formik: BehaviourSupportPlanFormik,
        component: <BehaviourSupportPlan isViewMode={isViewMode} />,
      };
    case FormType.ABOUT_ME_ASSESSMENT:
      return {
        formik: AboutMeAssessmentFormik,
        component: <AboutMeAssessmemnt isViewMode={isViewMode} />,
      };
    case FormType.SELF_ADMINISTRATION_OF_MEDICATION:
      return {
        formik: SelfAdministrationFormik,
        component: <SelfAdministration isViewMode={isViewMode} />,
      };
    case FormType.THE_BARTHEL_INDEX:
      return {
        formik: BarthelIndexFormik,
        component: <BarthelIndex isViewMode={isViewMode} />,
      };
    case FormType.BRADEN_SCALE:
      return {
        formik: BradenScaleFormik,
        component: <BradenScale isViewMode={isViewMode} />,
      };
    case FormType.FALL_RISK_ASSESSMENT_TOOL:
      return {
        formik: FallRiskFormik,
        component: <FallRiskAssessment isViewMode={isViewMode} />,
      };
    case FormType.ORAL_HEALTH_ASSESSMENT_TOOL:
      return {
        formik: OralHealthAssessmentFormik,
        component: <OralHealthAssessment isViewMode={isViewMode} />,
      };
    case FormType.MINI_NUTRITIONAL_ASSESSMENT:
      return {
        formik: MiniNutritionalAssessmentFormik,
        component: <MiniNutritionAssessment isViewMode={isViewMode} />,
      };
    case FormType.ADMISSION_AND_INTAKE:
      return {
        formik: AdmmissionIntakeFormik,
        component: <AdmissionIntake isViewMode={isViewMode} />,
      };
    case FormType.MODIFIED_RESIDENT_VERBAL_BRIEF_PAIN:
      return {
        formik: ModifiedResidentFormik,
        component: <ModifiedResident isViewMode={isViewMode} />,
      };
    case FormType.DELIRIUM_SCREEN:
      return {
        formik: DeliriumScreeningFormik,
        component: <DeliriumScreening isViewMode={isViewMode} />,
      };
    case FormType.DE_MORTON_MOBILITY_INDEX:
      return {
        formik: DeMortonMobilityFormik,
        component: <DeMortonMobilityIndex isViewMode={isViewMode} />,
      };
    default:
      return {
        formik: undefined,
        component: <></>,
      };
  }
};
