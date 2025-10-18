import { memo, useEffect, useState } from 'react';
import { Form, Formik } from 'formik';

import {
  FormSubmitButton,
  MyButton,
  MyFormWrapper,
  MyInput,
  MyModal,
} from '@/components';
import {
  AppIcon,
  AsyncState,
  Chart,
  Wound_ExudateLevel,
  Wound_ExudateType,
  Wound_InfectionLocalType,
  Wound_InfectionSpreadingType,
  Wound_PainType,
  WoundRecordStatus,
  type IWound,
  type IWoundRecord,
  type ListQuery,
  type StepController,
} from '@/interfaces';
import { useChartApi } from '@/apiHooks';

import { WoundRecordFormik } from '../helpers';

export default function EditWoundRecord({
  query,
  edit_id,
  onClose,
  wound,
  isViewMode,
  stepController,
}: {
  query: ListQuery;
  wound: IWound;
  edit_id?: string;
  isViewMode?: boolean;
  onClose?: () => void;
  stepController?: StepController;
}) {
  const [open, setOpen] = useState(edit_id || isViewMode || false);
  const {
    details,
    detailsState,
    editHandler,
    getDetailsHander,
    getListHander,
  } = useChartApi();
  const onSubmit = async (values: any) => {
    await editHandler(
      Chart.WOUND_RECORD,
      {
        resident_id: query?.resident_id,
        chart_type: Chart.WOUND_RECORD,
        wound: wound?.id,
        ...values,
      },
      {
        async onSuccess() {
          await getListHander(Chart.WOUND_RECORD, query, wound?.id);
          onCloseHandler();
        },
      }
    );
  };
  useEffect(() => {
    if (!edit_id) return;
    getDetailsHander(Chart.WOUND_RECORD, edit_id);
  }, [edit_id, isViewMode]);

  const onCloseHandler = () => {
    setOpen(false);
    typeof onClose == 'function' && onClose();
  };
  return (
    <>
      {!(edit_id || isViewMode) && (
        <div>
          <MyButton
            block
            iconType={AppIcon.ADD}
            size="middle"
            color="primary"
            onClick={() => setOpen(true)}
            name="New Record"
          />
        </div>
      )}
      {open && (
        <MyModal
          stepConroller={isViewMode ? stepController : undefined}
          onCancel={onCloseHandler}
          title={`${isViewMode ? 'View' : edit_id ? 'Edit' : 'View'} Wound Record`}
        >
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={WoundRecordFormik.initialValues(
              edit_id && details ? (details as IWoundRecord) : {}
            )}
            validationSchema={WoundRecordFormik.validationSchema}
          >
            {({ values }) => {
              if (edit_id && detailsState === AsyncState.LOADING) {
                return (
                  <span className="text-center text-sm text-gray-500">
                    Loading...
                  </span>
                );
              }
              return (
                <Form className="flex flex-col gap-4">
                  <IntroSection isViewMode={!!isViewMode} />
                  <WoundBedAssessmentSection
                    isViewMode={!!isViewMode}
                    isSwabTaken={values?.wound_bed_assessment?.swab_taken}
                  />
                  <WoundEdgeAssessmentSection isViewMode={!!isViewMode} />
                  <PreiwoundSkinAssessmentSection isViewMode={!!isViewMode} />
                  <ManagementGoalSection isViewMode={!!isViewMode} />
                  <FollowUpPlanSection
                    isViewMode={!!isViewMode}
                    isReferralRequired={values?.follow_up?.referral?.required}
                  />
                  {!isViewMode && (
                    <FormSubmitButton
                      discardButton={{
                        hide: true,
                      }}
                      submitButton={{
                        label: 'Submit',
                      }}
                    />
                  )}
                </Form>
              );
            }}
          </Formik>
        </MyModal>
      )}
    </>
  );
}

// Intro Section
const IntroSection = memo(({ isViewMode }: { isViewMode: boolean }) => {
  return (
    <>
      <MyInput
        isViewMode={isViewMode}
        inputSize="middle"
        isRequired
        name="date"
        label="Date"
        inputType="date"
      />
      <MyInput
        isViewMode={isViewMode}
        name="status"
        inputType="radio"
        isRequired
        inputSize="middle"
        label="Status"
        radioOptions={[
          {
            label: 'First Visit (N/A)',
            value: WoundRecordStatus.FIRST_VISIT,
          },
          {
            label: 'Static',
            value: WoundRecordStatus.STATIC,
          },
          {
            label: 'Improving',
            value: WoundRecordStatus.IMPROVING,
          },
          {
            label: 'Deteriorating',
            value: WoundRecordStatus.DETERIORATING,
          },
        ]}
      />
      {/* Size */}
      <div className="flex flex-col gap-2">
        <span className="font-medium">
          Size <span className="text-red-500">*</span>
        </span>
        <div className="text-text-secondary grid grid-cols-3 gap-4">
          <div className="flex items-center gap-1 text-sm">
            <span>Length:</span>
            <MyInput
              isViewMode={isViewMode}
              inputSize="middle"
              inputType="number"
              placeholder="00"
              name="size.length"
              addonAfter="mm"
            />
          </div>
          <div className="flex items-center gap-1">
            <span>Width:</span>
            <MyInput
              isViewMode={isViewMode}
              inputSize="middle"
              inputType="number"
              placeholder="00"
              name="size.width"
              addonAfter="mm"
            />
          </div>
          <div className="flex items-center gap-1">
            <span>Depth:</span>
            <MyInput
              isViewMode={isViewMode}
              inputSize="middle"
              inputType="number"
              placeholder="00"
              name="size.depth"
              addonAfter="mm"
            />
          </div>
        </div>
      </div>
      {/* Pain level */}
      <div className="flex flex-col gap-2">
        <span>
          Pain level <span className="text-red-500">*</span>
        </span>
        <div className="grid grid-cols-10">
          {new Array(10).fill(' ').map((v, key) => {
            const bgColor = [
              'bg-red-50',
              'bg-red-100',
              'bg-red-200',
              'bg-red-300',
              'bg-red-400',
              'bg-red-500',
              'bg-red-600',
              'bg-red-700',
              'bg-red-800',
              'bg-red-900',
            ];
            return (
              <div
                key={key}
                className="flex flex-col gap-1 text-center text-xs"
              >
                <div
                  className={`flex items-center justify-center ${bgColor[key]} h-12 w-full`}
                >
                  <MyInput
                    isViewMode={isViewMode}
                    inputType="radio"
                    radioOptions={[
                      {
                        label: '',
                        value: key,
                      },
                    ]}
                    name="pain_level"
                  />
                </div>
                <span>{key}</span>
              </div>
            );
          })}
        </div>
        <div className="text-text-secondary flex items-center justify-between text-xs">
          <span>No Pain</span>
          <span>Moderate Pain</span>
          <span>Worst Pain</span>
        </div>
      </div>

      {/* Pain type */}
      <MyInput
        name="pain_type"
        inputType="radio"
        isRequired
        inputSize="middle"
        label="Pain type"
        isViewMode={isViewMode}
        radioOptions={[
          {
            label: 'No pain',
            value: Wound_PainType.NO_PAIN,
          },
          {
            label: 'Constant',
            value: Wound_PainType.CONSTANT,
          },
          {
            label: 'Dressing Change',
            value: Wound_PainType.DRESSING_CHANGE,
          },
        ]}
      />
    </>
  );
});

// Wound Bed Assessment section
const WoundBedAssessmentSection = memo(
  ({
    isSwabTaken,
    isViewMode,
  }: {
    isSwabTaken: boolean;
    isViewMode: boolean;
  }) => {
    const TissueType = [
      {
        label: 'Nectotic',
        key: 'necrotic',
      },
      {
        label: 'Granulating',
        key: 'granulating',
      },
      {
        label: 'Sloughy',
        key: 'sloughy',
      },
      {
        label: 'Epithelialising',
        key: 'epithelialising',
      },
    ];

    const ExudateLevelOptions = [
      {
        label: 'Dry',
        value: Wound_ExudateLevel.DRY,
      },
      {
        label: 'Low',
        value: Wound_ExudateLevel.LOW,
      },
      {
        label: 'Medium',
        value: Wound_ExudateLevel.MEDIUM,
      },
      {
        label: 'High',
        value: Wound_ExudateLevel.HIGH,
      },
    ];
    const ExudateTypeOptions = [
      {
        label: 'Think/watery',
        value: Wound_ExudateType.THIN_WATERY,
      },
      {
        label: 'Cloudy',
        value: Wound_ExudateType.CLOUDY,
      },
      {
        label: 'Thick',
        value: Wound_ExudateType.THICK,
      },
      {
        label: 'Purulent',
        value: Wound_ExudateType.PURULENT,
      },
      {
        label: 'Clear',
        value: Wound_ExudateType.CLEAR,
      },
      {
        label: 'Pink/red',
        value: Wound_ExudateType.PINK_RED,
      },
    ];

    const InfectionLocalTypeOptions = [
      {
        label: 'Increased pain',
        value: Wound_InfectionLocalType.INCREASED_PAIN,
      },
      {
        label: 'Erythema',
        value: Wound_InfectionLocalType.ERYTHEMA,
      },
      {
        label: 'Oedema',
        value: Wound_InfectionLocalType.OEDEMA,
      },
      {
        label: 'Local warmth',
        value: Wound_InfectionLocalType.LOCAL_WARMTH,
      },
      {
        label: 'Increased exudate',
        value: Wound_InfectionLocalType.INCREASED_EXUDATE,
      },
      {
        label: 'Delayed healing',
        value: Wound_InfectionLocalType.DELAYED_HEALING,
      },
      {
        label: 'Friable granulation tissue',
        value: Wound_InfectionLocalType.FRIABLE_GRANULATION_TISSUE,
      },
      {
        label: 'Malodour',
        value: Wound_InfectionLocalType.MALODOUR,
      },
      {
        label: 'Pocketing',
        value: Wound_InfectionLocalType.POCKETING,
      },
    ];

    const InfectionSpreadingTypeOptions = [
      {
        label: 'Increased erythema',
        value: Wound_InfectionSpreadingType.INCREASED_ERYTHEMA,
      },
      {
        label: 'Pyrexia',
        value: Wound_InfectionSpreadingType.PYREXIA,
      },
      {
        label: 'Abscess/pus',
        value: Wound_InfectionSpreadingType.ABSCESS_PUS,
      },
      {
        label: 'Wound breakdown',
        value: Wound_InfectionSpreadingType.WOUND_BREAKDOWN,
      },
      {
        label: 'Cellulitis',
        value: Wound_InfectionSpreadingType.CELLULITIS,
      },
      {
        label: 'General malaise',
        value: Wound_InfectionSpreadingType.GENERAL_MALAISE,
      },
      {
        label: 'Raised WBC count',
        value: Wound_InfectionSpreadingType.RAISED_WBC_COUNT,
      },
      {
        label: 'Lymphangitis',
        value: Wound_InfectionSpreadingType.LYMPHANGITIS,
      },
    ];

    return (
      <MyFormWrapper title="Wound Bed Assessment">
        <div className="flex flex-col gap-4">
          {/* Tissue type */}
          <div className="flex flex-col gap-2">
            <span className="text-brand-blue font-medium">Tissue Type</span>
            <div className="grid grid-cols-2 gap-2">
              {TissueType?.map(({ key, label }) => {
                return (
                  <div key={key} className="flex items-center text-sm">
                    <span className="w-[100px]">{label}</span>
                    <div className="w-[100px]">
                      <MyInput
                        isViewMode={isViewMode}
                        inputSize="middle"
                        inputType="number"
                        placeholder="00"
                        name={`wound_bed_assessment.tissue_type.${key}`}
                        addonAfter="%"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Exudate */}
          <div className="flex flex-col gap-2">
            <span className="text-brand-blue font-medium">Exudate</span>
            <MyInput
              label="Level"
              isViewMode={isViewMode}
              inputType="radio"
              radioOptions={ExudateLevelOptions}
              name="wound_bed_assessment.exudate.level"
            />
            <MyInput
              label="Type"
              inputType="checkbox-group"
              isViewMode={isViewMode}
              radioOptions={ExudateTypeOptions}
              name="wound_bed_assessment.exudate.type"
            />
          </div>
          {/* Infection */}
          <div className="flex flex-col gap-2">
            <span className="text-brand-blue font-medium">Infection</span>
            <MyInput
              label="Local"
              isViewMode={isViewMode}
              inputType="select"
              placeholder="Select infections"
              inputSize="middle"
              options={InfectionLocalTypeOptions}
              name="wound_bed_assessment.infection.local"
            />
            <MyInput
              isViewMode={isViewMode}
              label="Spreading/systemic"
              inputType="select"
              inputSize="middle"
              placeholder="Select spreading/systemic"
              options={InfectionSpreadingTypeOptions}
              name="wound_bed_assessment.infection.spreading"
            />
          </div>

          {/* Swap */}
          <MyInput
            isViewMode={isViewMode}
            inputType="radio"
            label="Swap Taken"
            radioOptions={[
              {
                label: 'Yes',
                value: true,
              },
              {
                label: 'No',
                value: false,
              },
            ]}
            name="wound_bed_assessment.swab_taken"
          />
          {isSwabTaken && (
            <MyInput
              inputType="text"
              isViewMode={isViewMode}
              inputSize="middle"
              label="Swap Result"
              placeholder="Enter swap result"
              name="wound_bed_assessment.swab_result"
            />
          )}
        </div>
      </MyFormWrapper>
    );
  }
);

// Wound Edge Assessment section
const WoundEdgeAssessmentSection = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    const WoundEdgeOption = [
      {
        label: 'Maceration',
        key: 'maceration',
      },
      {
        label: 'Undermining',
        key: 'undermining',
      },
      {
        label: 'Dehydration',
        key: 'dehydration',
      },
      {
        label: 'Rolled Edges',
        key: 'rolled_edges',
      },
    ];

    return (
      <MyFormWrapper title="Wound Edge Assessment">
        <div className="flex flex-col gap-2">
          <span className="text-brand-blue font-medium">
            Wound edge Assessment
          </span>
          <div className="grid grid-cols-2 gap-2">
            {WoundEdgeOption?.map(({ key, label }) => {
              return (
                <MyInput
                  key={key}
                  isViewMode={isViewMode}
                  label={label}
                  inputSize="middle"
                  inputType="checkbox"
                  name={`wound_edge_assessment.${key}`}
                  addonAfter="%"
                />
              );
            })}
          </div>
        </div>
      </MyFormWrapper>
    );
  }
);

// Preiwound skin Assessment section
const PreiwoundSkinAssessmentSection = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    const WoundEdgeOption = [
      {
        label: 'Maceration',
        key: 'maceration',
      },
      {
        label: 'Excoriation',
        key: 'excoriation',
      },
      {
        label: 'Dry Skin',
        key: 'dry_skin',
      },
      {
        label: 'Hyperkeratosis',
        key: 'hyperkeratosis',
      },
      {
        label: 'Callus',
        key: 'callus',
      },
      {
        label: 'Eczema',
        key: 'eczema',
      },
    ];

    return (
      <MyFormWrapper title="Preiwound skin Assessment">
        <div className="flex flex-col gap-2">
          <span className="text-brand-blue font-medium">
            Preiwound skin Assessment
          </span>
          <div className="grid grid-cols-2 gap-2">
            {WoundEdgeOption?.map(({ key, label }) => {
              return (
                <div key={key} className="flex items-center text-sm">
                  <span className="w-[110px]">{label}</span>
                  <div className="w-[100px]">
                    <MyInput
                      isViewMode={isViewMode}
                      inputSize="middle"
                      inputType="number"
                      placeholder="00"
                      name={`periwound_skin_assessment.${key}`}
                      addonAfter="cm"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </MyFormWrapper>
    );
  }
);

// Management Goals
const ManagementGoalSection = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    const WoundBedAssessmentGoals = [
      'Remove non-viable tissue',
      'Manage exudate',
      'Manage bacterial burden',
      'Rehydrate wound bed',
      'Protect granulation/epithelial tissue',
    ];

    const PeriwoundSkinAssessmentGoals = [
      'Manage exudate',
      'Protect skin',
      'Rehydrate skin',
      'Remove non-viable tissue',
    ];

    const WoundEdgeAssessmentGoals = [
      'Manage exudate',
      'Rehydrate wound edge',
      'Remove non-viable tissue',
      'Protect granulation/epithelial tissue',
    ];

    return (
      <MyFormWrapper title="Management Goals">
        <div className="flex flex-col gap-2">
          <MyInput
            label="Wound edge Assessment"
            inputSize="middle"
            inputType="checkbox-group"
            radioOptions={WoundEdgeAssessmentGoals?.map((e) => ({
              label: e,
              value: e,
            }))}
            isViewMode={isViewMode}
            name={`management_goals.wound_edge_assessment`}
          />
          <MyInput
            label="Wound bed Assessment"
            inputSize="middle"
            inputType="checkbox-group"
            radioOptions={WoundBedAssessmentGoals?.map((e) => ({
              label: e,
              value: e,
            }))}
            isViewMode={isViewMode}
            name={`management_goals.wound_bed_assessment`}
          />{' '}
          <MyInput
            label="Periwound skin Assessment"
            inputSize="middle"
            inputType="checkbox-group"
            radioOptions={PeriwoundSkinAssessmentGoals?.map((e) => ({
              label: e,
              value: e,
            }))}
            isViewMode={isViewMode}
            name={`management_goals.periwound_skin_assessment`}
          />
          <MyInput
            inputType="text-area"
            label="Other management goals"
            name="management_goals.other_goal"
            isViewMode={isViewMode}
          />
        </div>
      </MyFormWrapper>
    );
  }
);

// Follow up section
const FollowUpPlanSection = memo(
  ({
    isReferralRequired,
    isViewMode,
  }: {
    isReferralRequired: boolean;
    isViewMode: boolean;
  }) => {
    return (
      <MyFormWrapper title="Follow up plan">
        <div className="flex flex-col gap-2">
          <MyInput
            inputType="date"
            inputSize="middle"
            label="Date of next visit"
            name="follow_up.next_visit"
            isViewMode={isViewMode}
          />
          <MyInput
            inputType="text"
            inputSize="middle"
            label="Main objective of next visit"
            name="follow_up.next_visit_objective"
            isViewMode={isViewMode}
          />
          <MyInput
            inputType="date"
            inputSize="middle"
            label="Date of reassessment"
            name="follow_up.reassessment"
            isViewMode={isViewMode}
          />
          <MyInput
            inputType="radio"
            radioOptions={[
              {
                label: 'Yes',
                value: true,
              },
              {
                label: 'No',
                value: false,
              },
            ]}
            isViewMode={isViewMode}
            label="Refferal needed"
            name="follow_up.referral.required"
          />
          {isReferralRequired && (
            <>
              <MyInput
                inputSize="middle"
                label="Referall Person"
                name="follow_up.referral.user"
                isViewMode={isViewMode}
              />
              <MyInput
                inputSize="middle"
                label="Referall Date"
                inputType="date"
                isViewMode={isViewMode}
                name="follow_up.referral.date"
              />
            </>
          )}
        </div>
      </MyFormWrapper>
    );
  }
);
