import { FormType, type StepController } from '@/interfaces';
import { FormTypeLabel } from '@/utils';
import { MyModal } from '@/components';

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
} from '../../forms';

interface Props {
  stepController: StepController;
  type: FormType;
  onClose: () => void;
  id: string;
}
export default function ViewForm({ type, stepController, onClose }: Props) {
  const FormRender = (() => {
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
        return <BradenScale />;
      case FormType.FALL_RISK_ASSESSMENT_TOOL:
        return <FallRiskAssessment />;
      case FormType.ORAL_HEALTH_ASSESSMENT_TOOL:
        return <OralHealthAssessment />;
      case FormType.MINI_NUTRITIONAL_ASSESSMENT:
        return <MiniNutritionAssessment />;
      case FormType.ADMISSION_AND_INTAKE:
        return <AdmissionIntake />;
      case FormType.DELIRIUM_SCREEN:
        return <DeliriumScreening />;
      case FormType.DE_MORTON_MOBILITY_INDEX:
        return <DeMortonMobilityIndex />;
      default:
        return <></>;
    }
  })();

  return (
    <MyModal
      stepConroller={stepController}
      width={799}
      className="bg-gray-50"
      onCancel={() => onClose()}
      title={FormTypeLabel[type]}
    >
      {FormRender}
    </MyModal>
  );
}
