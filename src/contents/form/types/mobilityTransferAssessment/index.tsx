import { memo } from 'react';

import { InputFieldWrapper, MyFormWrapper, MyInput } from '@/components';

import {
  BedMobilityEquipmentOptions,
  MobilityStatusOptions,
  BodyPartAssessmentOptions,
  CongnitiveFunctionOptions,
  LongTermMobilityGoals,
  MobilityTransferFormik,
  NumberOfFallsOptions,
  NumberOfRegularMeications,
  ReasonForAssessmentOptions,
  ReferralsProfessionals,
  ShortTermMobilityGoals,
  LieToSitEquipmentOptions,
  SitToStandEquipmentOptions,
  ChairToChiarEquipmentOptions,
  MobilityAidsEquipmentOptions,
  PlannedInteventions,
} from './helpers';
import { useFormikContext } from 'formik';
import { type Form, type MobilityTransferAssessmentForm } from '@/interfaces';

export default function MobilityTransferAssessment({
  isViewMode,
}: {
  isViewMode: boolean;
}) {
  const {
    values: { data: values },
  } = useFormikContext<Form<MobilityTransferAssessmentForm>>();
  return (
    <div className="flex flex-col gap-4">
      <IntroSection
        isViewMode={isViewMode}
        present_pain={values?.present_pain}
      />
      <AssessmentManagementSection isViewMode={isViewMode} />
      <PlannedInterventionSection
        isViewMode={isViewMode}
        referral_required={
          !!values?.interventions_and_goals?.referrals_required
        }
      />
      <GoalChoiceSection isViewMode={isViewMode} />
    </div>
  );
}

// Intro section
const IntroSection = memo(
  ({
    present_pain,
    isViewMode,
  }: {
    present_pain: boolean;
    isViewMode: boolean;
  }) => {
    return (
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            name="date"
            isRequired
            inputType="date"
            label="Date"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            options={ReasonForAssessmentOptions.map((e) => ({
              label: e,
              value: e,
            }))}
            placeholder="Select reason for assessment"
            inputType="select"
            name="data.reason_for_assessment"
            label="Reason for assessment"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text-area"
            placeholder="E.g., arthritis, stroke, dementia, Parkinson’s, pain, neurological disorders, behavioural concerns impacting mobility."
            name="data.medical_history"
            label="Full medical history and related medical, cognitive and/or behavioural conditions impacting on the resident’s mobility:"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text-area"
            placeholder="E.g., relevant past history — diabetes, hypertension, heart or lung conditions."
            name="data.past_history"
            label="Past History"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            name="data.present_pain"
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
            inputType="radio"
            label="Present Pain"
          />
        </InputFieldWrapper>
        {present_pain && (
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.pain_description"
              placeholder="Document location"
              label="Where is the pain?"
            />
          </InputFieldWrapper>
        )}
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="select"
            name="data.cognitive_function"
            options={CongnitiveFunctionOptions?.map((e) => ({
              label: e,
              value: e,
            }))}
            placeholder="Select cognitive function/communication/behaviour"
            label="Cognitive function/communication/behaviour"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="date"
            name="data.history_of_falls"
            label="History of falls/date of last fall"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="select"
            options={NumberOfFallsOptions?.map((e) => ({
              label: e,
              value: e,
            }))}
            placeholder="Select number of falls"
            name="data.number_of_falls_3_months"
            label="Number of falls – past 3 months"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            name="data.medications"
            inputType="select"
            options={NumberOfRegularMeications?.map((e) => ({
              label: e,
              value: e,
            }))}
            placeholder="Select options"
            label="Number of regular medications (More than 4 increases risk of falls)"
          />
        </InputFieldWrapper>
      </div>
    );
  }
);

// Assessment and management
const AssessmentManagementSection = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    return (
      <MyFormWrapper title="Assessment and Management">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <div className="grid grid-cols-2 gap-4">
              <MyInput
                isViewMode={isViewMode}
                name="data.assessment_management.right_upper_limb"
                label="Right upper limb"
                inputType="select"
                options={BodyPartAssessmentOptions?.map((e) => ({
                  label: e,
                  value: e,
                }))}
              />
              <MyInput
                isViewMode={isViewMode}
                inputType="select"
                options={BodyPartAssessmentOptions?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                name="data.assessment_management.left_upper_limb"
                label="Left upper limb"
              />
              <MyInput
                isViewMode={isViewMode}
                inputType="select"
                options={BodyPartAssessmentOptions?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                name="data.assessment_management.right_lower_limb"
                label="Right lower limb"
              />
              <MyInput
                isViewMode={isViewMode}
                inputType="select"
                options={BodyPartAssessmentOptions?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                name="data.assessment_management.left_lower_limb"
                label="Left lower limb"
              />
              <MyInput
                isViewMode={isViewMode}
                inputType="select"
                options={BodyPartAssessmentOptions?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                name="data.assessment_management.hands"
                label="Hands"
              />
              <MyInput
                isViewMode={isViewMode}
                inputType="select"
                options={BodyPartAssessmentOptions?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                name="data.assessment_management.head_neck_trunk"
                label="Head/neck/trunk"
              />
            </div>
          </InputFieldWrapper>
          {/* Mobility */}
          <div className="flex flex-col gap-2">
            <span className="text-brand-blue text-sm font-medium">
              Mobility
            </span>
            <div className="flex flex-col gap-4">
              {/* bed mobility */}
              <InputFieldWrapper>
                <div className="flex flex-col gap-1">
                  <span className="text-text-secondary text-sm font-medium">
                    Bed Mobility
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <MyInput
                      isViewMode={isViewMode}
                      name="data.mobility.bed_mobility.status"
                      label="Status"
                      inputType="select"
                      options={MobilityStatusOptions.map((e) => ({
                        label: e,
                        value: e,
                      }))}
                    />
                    <MyInput
                      isViewMode={isViewMode}
                      name="data.mobility.bed_mobility.equipment_required"
                      label="Equipment (if required)"
                      inputType="select"
                      options={BedMobilityEquipmentOptions.map((e) => ({
                        label: e,
                        value: e,
                      }))}
                    />
                  </div>
                </div>
              </InputFieldWrapper>
              {/*Lie to Sit / Sit to Lie  */}
              <InputFieldWrapper>
                <div className="flex flex-col gap-1">
                  <span className="text-text-secondary text-sm font-medium">
                    Lie to Sit / Sit to Lie
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <MyInput
                      isViewMode={isViewMode}
                      name="data.mobility.lie_to_sit.status"
                      label="Status"
                      inputType="select"
                      options={MobilityStatusOptions.map((e) => ({
                        label: e,
                        value: e,
                      }))}
                    />
                    <MyInput
                      isViewMode={isViewMode}
                      name="data.mobility.lie_to_sit.equipment_required"
                      label="Equipment (if required)"
                      inputType="select"
                      options={LieToSitEquipmentOptions.map((e) => ({
                        label: e,
                        value: e,
                      }))}
                    />
                  </div>
                </div>
              </InputFieldWrapper>

              {/* Sit to stand transfer */}
              <InputFieldWrapper>
                <div className="flex flex-col gap-1">
                  <span className="text-text-secondary text-sm font-medium">
                    Sit to stand transfer
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <MyInput
                      isViewMode={isViewMode}
                      name="data.mobility.sit_to_stand.status"
                      label="Status"
                      inputType="select"
                      options={MobilityStatusOptions.map((e) => ({
                        label: e,
                        value: e,
                      }))}
                    />
                    <MyInput
                      isViewMode={isViewMode}
                      name="data.mobility.sit_to_stand.equipment_required"
                      label="Equipment (if required)"
                      inputType="select"
                      options={SitToStandEquipmentOptions.map((e) => ({
                        label: e,
                        value: e,
                      }))}
                    />
                  </div>
                </div>
              </InputFieldWrapper>
              {/* Chair to chair transfer */}
              <InputFieldWrapper>
                <div className="flex flex-col gap-1">
                  <span className="text-text-secondary text-sm font-medium">
                    Chair to chair transfer
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <MyInput
                      isViewMode={isViewMode}
                      name="data.mobility.chair_to_chair.status"
                      label="Status"
                      inputType="select"
                      options={MobilityStatusOptions.map((e) => ({
                        label: e,
                        value: e,
                      }))}
                    />
                    <MyInput
                      isViewMode={isViewMode}
                      name="data.mobility.chair_to_chair.equipment_required"
                      label="Equipment (if required)"
                      inputType="select"
                      options={ChairToChiarEquipmentOptions.map((e) => ({
                        label: e,
                        value: e,
                      }))}
                    />
                  </div>
                </div>
              </InputFieldWrapper>
              <InputFieldWrapper>
                <div className="flex flex-col gap-2">
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.mobility.ambulation"
                    label="Ambulation"
                    inputType="select"
                    options={MobilityStatusOptions.map((e) => ({
                      label: e,
                      value: e,
                    }))}
                  />
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.mobility.gait_pattern"
                    label="Gait pattern / Locomotion"
                    inputType="select"
                    options={MobilityStatusOptions.map((e) => ({
                      label: e,
                      value: e,
                    }))}
                  />
                </div>
              </InputFieldWrapper>

              {/* Locomotion */}
              <InputFieldWrapper>
                <div className="flex flex-col gap-1">
                  <span className="text-text-secondary text-sm font-medium">
                    Locomotion
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <MyInput
                      isViewMode={isViewMode}
                      name="data.mobility.locomotion.status"
                      label="Status"
                      inputType="select"
                      options={MobilityStatusOptions.map((e) => ({
                        label: e,
                        value: e,
                      }))}
                    />
                    <MyInput
                      isViewMode={isViewMode}
                      name="data.mobility.locomotion.mobility_aids_required"
                      label="Mobility aids (if required)"
                      inputType="select"
                      options={MobilityAidsEquipmentOptions.map((e) => ({
                        label: e,
                        value: e,
                      }))}
                    />
                  </div>
                </div>
              </InputFieldWrapper>
            </div>
          </div>

          {/* Balance and posture */}

          <div className="flex flex-col gap-4">
            <span className="text-brand-blue text-sm font-medium">
              Balance and Posture
            </span>
            <InputFieldWrapper>
              <div className="flex flex-col gap-1">
                <span className="text-text-secondary text-sm font-medium">
                  Sitting Balance
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.balance_and_posture.sitting_balance.status"
                    label="Status"
                    inputType="select"
                    options={MobilityStatusOptions.map((e) => ({
                      label: e,
                      value: e,
                    }))}
                  />
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.balance_and_posture.sitting_balance.equipment_required"
                    label="Equipment (if required)"
                    inputType="select"
                    options={BedMobilityEquipmentOptions.map((e) => ({
                      label: e,
                      value: e,
                    }))}
                  />
                </div>
              </div>
            </InputFieldWrapper>
            <InputFieldWrapper>
              <div className="flex flex-col gap-1">
                <span className="text-text-secondary text-sm font-medium">
                  Standing Balance
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.balance_and_posture.standing_balance.status"
                    label="Status"
                    inputType="select"
                    options={MobilityStatusOptions.map((e) => ({
                      label: e,
                      value: e,
                    }))}
                  />
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.balance_and_posture.standing_balance.equipment_required"
                    label="Equipment (if required)"
                    inputType="select"
                    options={BedMobilityEquipmentOptions.map((e) => ({
                      label: e,
                      value: e,
                    }))}
                  />
                </div>
              </div>
            </InputFieldWrapper>
          </div>
        </div>
      </MyFormWrapper>
    );
  }
);

const PlannedInterventionSection = memo(
  ({
    referral_required,
    isViewMode,
  }: {
    referral_required: boolean;
    isViewMode: boolean;
  }) => {
    return (
      <MyFormWrapper title="Planned invertentions">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.interventions_and_goals.planned_interventions"
              label="Planned interventions"
              inputType="select"
              options={PlannedInteventions?.map((e) => ({
                label: e,
                value: e,
              }))}
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.interventions_and_goals.referrals_required"
              label="Are referrals required to support the resident’s mobility?"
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
            />
          </InputFieldWrapper>

          {referral_required && (
            <InputFieldWrapper>
              <MyInput
                isViewMode={isViewMode}
                label="Mobility-Related Professionals"
                name="data.interventions_and_goals.referral_professionals"
                inputType="select"
                options={ReferralsProfessionals.map((e) => ({
                  label: e,
                  value: e,
                }))}
              />
            </InputFieldWrapper>
          )}
        </div>
      </MyFormWrapper>
    );
  }
);

const GoalChoiceSection = memo(({ isViewMode }: { isViewMode: boolean }) => {
  return (
    <MyFormWrapper title="Goals and Choices">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            name="data.interventions_and_goals.resident_preferences"
            label="Does the resident have any preferences or choices around mobility and transfers?"
            inputType="text-area"
            placeholder="E.g., prefers walking with support, avoids hoist, prefers female staff, morning transfers."
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            label="Are there any risks associated with the resident meeting their preferences and choices 
around mobility and transfers?"
            name="data.interventions_and_goals.associated_risks"
            inputType="text-area"
            placeholder="E.g., risk of falls when walking unsupported, refusal of hoist may increase manual handling risk, delay in assistance if specific staff preferred."
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            label="What are the strategies in place to accept, minimize or mitigate the risk with the resident 
meeting their preferences and choices around mobility and transfers?"
            name="data.interventions_and_goals.risk_mitigation_strategies"
            inputType="text-area"
            placeholder="E.g., staff education on resident preferences, supervised ambulation with mobility aid, scheduled support from preferred staff where possible."
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            label="Short term mobility and transfer goals"
            inputType="select"
            options={ShortTermMobilityGoals.map((e) => ({
              label: e,
              value: e,
            }))}
            name="data.interventions_and_goals.short_term_goals"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            label="Long term mobility and transfer goals"
            inputType="select"
            options={LongTermMobilityGoals.map((e) => ({ label: e, value: e }))}
            name="data.interventions_and_goals.long_term_goals"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});

export { MobilityTransferFormik };
