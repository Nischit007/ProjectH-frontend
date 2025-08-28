import { useState } from 'react';

import { FormType } from '@/interfaces';
import { Forms } from '@/constants';
import { FormTypeLabel } from '@/utils';
import { MyButton, MyModal, MyTag } from '@/components';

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

export default function EditForm() {
  const [open, setOpen] = useState(false);
  const [selectedForm, setSelectedForm] = useState<FormType>(
    FormType.ORAL_HEALTH_ASSESSMENT_TOOL
  );

  const FormRender = (() => {
    switch (selectedForm) {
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
      case FormType.MODIFIED_RESIDENT_VERBAL_BRIEF_PAIN:
        return <ModifiedResident />;
      default:
        return <></>;
    }
  })();

  return (
    <>
      <div className="border-layout-border flex items-center gap-2 rounded-md border bg-gray-100 p-1">
        <MyTag
          styles={{
            minWidth: 200,
          }}
          value={selectedForm}
          onChange={(e: any) => setSelectedForm(e)}
          options={Forms?.map((e) => ({
            label: e?.name,
            value: e?.key,
          }))}
        />
        <MyButton
          onClick={() => setOpen(true)}
          name="Create"
          size="middle"
          color="primary"
        />
      </div>
      {open && (
        <MyModal
          width={799}
          className="bg-gray-50"
          onCancel={() => setOpen(false)}
          title={`Create ${FormTypeLabel[selectedForm] || ''}`}
        >
          {FormRender}
        </MyModal>
      )}
    </>
  );
}
