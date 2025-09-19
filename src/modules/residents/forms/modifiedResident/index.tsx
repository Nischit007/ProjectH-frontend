import { memo, useMemo } from 'react';
import { useFormikContext } from 'formik';

import { InputFieldWrapper, MyFormWrapper, MyInput } from '@/components';
import {
  type Form,
  ModifiedPain,
  type ModifiedResidentForm,
} from '@/interfaces';

import {
  EffectivenessIntervention,
  InterventionsApplied,
  ModifiedResidentFormik,
  MovementsObserved,
  PainDescription,
  PainImpactFields,
  PainType,
} from './helpers';

export default function ModifiedResident({
  isViewMode,
}: {
  isViewMode: boolean;
}) {
  const {
    values: { data: values },
  } = useFormikContext<Form<ModifiedResidentForm>>();
  const showDetailedAssessment =
    values?.pain_assessment?.pain_check ||
    values?.pain_assessment?.have_any_pain;
  return (
    <div className="flex flex-col gap-4">
      <div>
        <MyInput
          isRequired
          name="date"
          inputType="date"
          isViewMode={isViewMode}
          label="Date of activity"
        />
      </div>
      <PainAssessment
        isViewMode={isViewMode}
        pain_check={values?.pain_assessment?.pain_check}
        have_any_pain={values?.pain_assessment?.have_any_pain}
      />
      {showDetailedAssessment && (
        <>
          <DetailedPainAssessment isViewMode={isViewMode} />
          <PainImpact
            isViewMode={isViewMode}
            pain_impact_on_walking_ability={
              values?.pain_impact_on_walking_ability
            }
            general_activity={values?.general_activity}
            interactions_with_other_people={
              values?.interactions_with_other_people
            }
          />
          <PainManagement isViewMode={isViewMode} />
        </>
      )}
    </div>
  );
}

const PainAssessment = memo(
  ({
    pain_check,
    have_any_pain,
    isViewMode,
  }: {
    pain_check: boolean;
    have_any_pain: boolean;
    isViewMode: boolean;
  }) => {
    return (
      <MyFormWrapper title="Pain Assessment – Past 24 Hours">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-bold">1. Pain Check</span>
            <InputFieldWrapper>
              <MyInput
                isViewMode={isViewMode}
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
                isCreatable
                inputType="radio"
                label="Have you experienced any pain in the past 24 hours?"
                name="data.pain_assessment.pain_check"
              />
            </InputFieldWrapper>
          </div>
          {pain_check && (
            <InputFieldWrapper>
              <MyInput
                isViewMode={isViewMode}
                isCreatable
                label="Pain Type"
                inputType="select"
                options={PainType.map((e) => ({
                  label: e,
                  value: e,
                }))}
                name="data.pain_assessment.pain_type"
              />
            </InputFieldWrapper>
          )}
          <div className="flex flex-col gap-2">
            <span className="font-bold">2. Pain on Movement Assessment</span>
            <InputFieldWrapper>
              <MyInput
                isViewMode={isViewMode}
                isCreatable
                label="Movements Observed"
                inputType="select"
                options={MovementsObserved.map((e) => ({
                  label: e,
                  value: e,
                }))}
                name="data.pain_assessment.movement_observation"
              />
            </InputFieldWrapper>
          </div>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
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
              isCreatable
              inputType="radio"
              label="Did you have any pain while moving just now?"
              name="data.pain_assessment.have_any_pain"
            />
          </InputFieldWrapper>
          {have_any_pain && (
            <InputFieldWrapper>
              <MyInput
                isViewMode={isViewMode}
                inputType="text-area"
                label="Where was the pain located during movement?"
                name="data.pain_assessment.pain_location"
                placeholder="Pain Location"
              />
            </InputFieldWrapper>
          )}

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="select"
              isRequired
              options={[
                {
                  label: 'No Pain',
                  value: ModifiedPain.NO_PAIN,
                },
                {
                  label: 'Mild',
                  value: ModifiedPain.MILD,
                },
                {
                  label: 'Moderate',
                  value: ModifiedPain.MODERATE,
                },
                {
                  label: 'Severe',
                  value: ModifiedPain.SEVERE,
                },
              ]}
              placeholder="Select"
              label="Overall, how bad was your pain when you were moving just now?"
              name="data.pain_assessment.how_bad_was_pain"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text-area"
              label="Comment"
              name="data.pain_assessment.comment"
              placeholder="Comment"
            />
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);

const DetailedPainAssessment = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    return (
      <MyFormWrapper title="Detailed Pain Assessment">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-bold">3. Pain Description</span>
            <InputFieldWrapper>
              <MyInput
                isViewMode={isViewMode}
                isCreatable
                label="Tell me about all the pain you've had in the past 24 hours"
                inputType="select"
                options={PainDescription.map((e) => ({
                  label: e,
                  value: e,
                }))}
                name="data.detailed_pain_assessment.about_all_pain"
              />
            </InputFieldWrapper>
          </div>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text-area"
              label="Now, thinking about your pain overall — whether in one place or multiple places — describe how the pain has felt."
              name="data.detailed_pain_assessment.pain_felt"
              placeholder="State a brief description of your overall pain experience."
            />
          </InputFieldWrapper>
          <div className="flex flex-col gap-2">
            <span className="font-bold"> 4. Worst Pain Experienced</span>
            <InputFieldWrapper>
              <MyInput
                isViewMode={isViewMode}
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'No Pain',
                    value: ModifiedPain.NO_PAIN,
                  },
                  {
                    label: 'Mild',
                    value: ModifiedPain.MILD,
                  },
                  {
                    label: 'Moderate',
                    value: ModifiedPain.MODERATE,
                  },
                  {
                    label: 'Severe',
                    value: ModifiedPain.SEVERE,
                  },
                ]}
                placeholder="Select"
                label="How bad has your pain been at its worst?"
                name="data.detailed_pain_assessment.worst_pain_experience"
              />
            </InputFieldWrapper>
          </div>
          {/* <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text-area"
              label="Comment"
              name="data.detailed_pain_assessment.comment"
              placeholder="E.g., Worse in the morning, sharp when moving"
            />
          </InputFieldWrapper> */}
          <div className="flex flex-col gap-2">
            <span className="font-bold"> 5. Least Pain Experienced</span>
            <InputFieldWrapper>
              <MyInput
                inputType="select"
                isRequired
                isViewMode={isViewMode}
                options={[
                  {
                    label: 'No Pain',
                    value: ModifiedPain.NO_PAIN,
                  },
                  {
                    label: 'Mild',
                    value: ModifiedPain.MILD,
                  },
                  {
                    label: 'Moderate',
                    value: ModifiedPain.MODERATE,
                  },
                  {
                    label: 'Severe',
                    value: ModifiedPain.SEVERE,
                  },
                ]}
                placeholder="Select"
                label="How bad has your pain been at its least?"
                name="data.detailed_pain_assessment.least_pain_experience"
              />
            </InputFieldWrapper>
          </div>
          {/* <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text-area"
              label="Comment"
              name="data.detailed_pain_assessment.comment"
              placeholder="E.g., Better when resting, mild at night"
            />
          </InputFieldWrapper> */}
          <div className="flex flex-col gap-2">
            <span className="font-bold">6. Pain Right Now</span>
            <InputFieldWrapper>
              <MyInput
                isViewMode={isViewMode}
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'No Pain',
                    value: ModifiedPain.NO_PAIN,
                  },
                  {
                    label: 'Mild',
                    value: ModifiedPain.MILD,
                  },
                  {
                    label: 'Moderate',
                    value: ModifiedPain.MODERATE,
                  },
                  {
                    label: 'Severe',
                    value: ModifiedPain.SEVERE,
                  },
                ]}
                placeholder="Select"
                label="How bad is your pain right now?"
                name="data.detailed_pain_assessment.pain_right_now"
              />
            </InputFieldWrapper>
          </div>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text-area"
              label="Comment"
              name="data.detailed_pain_assessment.comment"
              placeholder="E.g., Slight ache now, no pain"
            />
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);

const PainImpact = memo(
  ({
    pain_impact_on_walking_ability,
    general_activity,
    interactions_with_other_people,
    isViewMode,
  }: {
    pain_impact_on_walking_ability?: ModifiedResidentForm['pain_impact_on_walking_ability'];
    general_activity?: ModifiedResidentForm['general_activity'];
    isViewMode: boolean;
    interactions_with_other_people?: ModifiedResidentForm['interactions_with_other_people'];
  }) => {
    const TotalScore = useMemo(() => {
      return [
        pain_impact_on_walking_ability,
        general_activity,
        interactions_with_other_people,
      ].reduce((pre: number, curr) => {
        if (typeof curr == 'number') {
          pre = pre + curr;
        }
        return pre;
      }, 0);
    }, [
      pain_impact_on_walking_ability,
      general_activity,
      interactions_with_other_people,
    ]);

    return (
      <MyFormWrapper title="3. Pain Impact on Daily Life">
        <div className="flex flex-col gap-4">
          {PainImpactFields?.map((values, key) => {
            return (
              <InputFieldWrapper key={key}>
                <MyInput
                  isViewMode={isViewMode}
                  isRequired
                  inputType="select"
                  name={values?.name}
                  label={`${values?.label}`}
                  options={values?.options?.map((e) => ({
                    label: `${e?.label} (${e?.value} points)`,
                    value: e?.value,
                  }))}
                />
              </InputFieldWrapper>
            );
          })}

          <div className="flex items-center justify-between rounded-md bg-green-100 p-4">
            <span>Total Score: </span>
            <b>{TotalScore}</b>
          </div>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text-area"
              name="data.comment"
              label="Comment"
              placeholder="Comment"
            />
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);

const PainManagement = memo(({ isViewMode }: { isViewMode: boolean }) => {
  return (
    <MyFormWrapper title="4. Pain Management – Intervention Record">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            isCreatable
            label="Interventions Applied"
            inputType="select"
            options={InterventionsApplied.map((e) => ({
              label: e,
              value: e,
            }))}
            name="data.pain_management.interventions_applied"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text-area"
            label="Immediate Action Taken"
            name="data.pain_management.immediate_action_taken"
            placeholder="Describe any immediate actions taken, e.g., repositioned resident, administered medication, informed RN, etc"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            label="Effectiveness of the Intervention"
            inputType="select"
            options={EffectivenessIntervention.map((e) => ({
              label: e,
              value: e,
            }))}
            name="data.pain_management.effectiveness_of_the_interventions"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text-area"
            label="Comment"
            name="data.pain_management.comment"
            placeholder="Comment"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});

export { ModifiedResidentFormik };
