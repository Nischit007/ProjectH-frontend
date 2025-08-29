import { memo, useMemo } from 'react';
import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyFormWrapper,
  MyInput,
} from '@/components';
import {
  EffectivenessIntervention,
  InterventionsApplied,
  ModifiedResidentFormik,
  MovementsObserved,
  PainDescription,
  PainImpactFields,
  PainType,
} from './helpers';
import { ModifiedPain, type ModifiedResidentForm } from '@/interfaces';

export default function ModifiedResident() {
  const onSubmit = () => {};
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={ModifiedResidentFormik.initialValues({})}
      validationSchema={ModifiedResidentFormik.validationSchema}
    >
      {({ values }) => {
        const showDetailedAssessment =
          values?.pain_assessment?.pain_check ||
          values?.pain_assessment?.have_any_pain;
        return (
          <Form className="flex flex-col gap-4">
            <PainAssessment
              pain_check={values?.pain_assessment?.pain_check}
              have_any_pain={values?.pain_assessment?.have_any_pain}
            />
            {showDetailedAssessment && (
              <>
                <DetailedPainAssessment />
                <PainImpact
                  pain_impact_on_walking_ability={
                    values?.pain_impact_on_walking_ability
                  }
                  general_activity={values?.general_activity}
                  interactions_with_other_people={
                    values?.interactions_with_other_people
                  }
                />
                <PainManagement />
              </>
            )}
            <FormSubmitButton discardButton={{ hide: true }} />
          </Form>
        );
      }}
    </Formik>
  );
}

const PainAssessment = memo(
  ({
    pain_check,
    have_any_pain,
  }: {
    pain_check: boolean;
    have_any_pain: boolean;
  }) => {
    return (
      <MyFormWrapper title="Pain Assessment – Past 24 Hours">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-bold">1. Pain Check</span>
            <InputFieldWrapper>
              <MyInput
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
                name="pain_assessment.pain_check"
              />
            </InputFieldWrapper>
          </div>
          {pain_check && (
            <InputFieldWrapper>
              <MyInput
                isCreatable
                label="Pain Type"
                inputType="select"
                options={PainType.map((e) => ({
                  label: e,
                  value: e,
                }))}
                name="pain_assessment.pain_type"
              />
            </InputFieldWrapper>
          )}
          <div className="flex flex-col gap-2">
            <span className="font-bold">2. Pain on Movement Assessment</span>
            <InputFieldWrapper>
              <MyInput
                isCreatable
                label="Movements Observed"
                inputType="select"
                options={MovementsObserved.map((e) => ({
                  label: e,
                  value: e,
                }))}
                name="pain_assessment.movement_observation"
              />
            </InputFieldWrapper>
          </div>

          <InputFieldWrapper>
            <MyInput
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
              name="pain_assessment.have_any_pain"
            />
          </InputFieldWrapper>
          {have_any_pain && (
            <InputFieldWrapper>
              <MyInput
                inputType="text-area"
                label="Where was the pain located during movement?"
                name="pain_assessment.pain_location"
                placeholder="Pain Location"
              />
            </InputFieldWrapper>
          )}

          <InputFieldWrapper>
            <MyInput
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
              name="pain_assessment.how_bad_was_pain"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              inputType="text-area"
              label="Comment"
              name="pain_assessment.comment"
              placeholder="Comment"
            />
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);

const DetailedPainAssessment = memo(() => {
  return (
    <MyFormWrapper title="Detailed Pain Assessment">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-bold">3. Pain Description</span>
          <InputFieldWrapper>
            <MyInput
              isCreatable
              label="Tell me about all the pain you've had in the past 24 hours"
              inputType="select"
              options={PainDescription.map((e) => ({
                label: e,
                value: e,
              }))}
              name="detailed_pain_assessment.about_all_pain"
            />
          </InputFieldWrapper>
        </div>

        <InputFieldWrapper>
          <MyInput
            inputType="text-area"
            label="Now, thinking about your pain overall — whether in one place or multiple places — describe how the pain has felt."
            name="detailed_pain_assessment.pain_felt"
            placeholder="State a brief description of your overall pain experience."
          />
        </InputFieldWrapper>
        <div className="flex flex-col gap-2">
          <span className="font-bold"> 4. Worst Pain Experienced</span>
          <InputFieldWrapper>
            <MyInput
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
              name="detailed_pain_assessment.worst_pain_experience"
            />
          </InputFieldWrapper>
        </div>
        <InputFieldWrapper>
          <MyInput
            inputType="text-area"
            label="Comment"
            name="detailed_pain_assessment.comment"
            placeholder="E.g., Worse in the morning, sharp when moving"
          />
        </InputFieldWrapper>
        <div className="flex flex-col gap-2">
          <span className="font-bold"> 5. Least Pain Experienced</span>
          <InputFieldWrapper>
            <MyInput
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
              label="How bad has your pain been at its least?"
              name="detailed_pain_assessment.least_pain_experience"
            />
          </InputFieldWrapper>
        </div>
        <InputFieldWrapper>
          <MyInput
            inputType="text-area"
            label="Comment"
            name="detailed_pain_assessment.comment"
            placeholder="E.g., Better when resting, mild at night"
          />
        </InputFieldWrapper>
        <div className="flex flex-col gap-2">
          <span className="font-bold">6. Pain Right Now</span>
          <InputFieldWrapper>
            <MyInput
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
              name="detailed_pain_assessment.pain_right_now"
            />
          </InputFieldWrapper>
        </div>
        <InputFieldWrapper>
          <MyInput
            inputType="text-area"
            label="Comment"
            name="detailed_pain_assessment.comment"
            placeholder="E.g., Slight ache now, no pain"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});

const PainImpact = memo(
  ({
    pain_impact_on_walking_ability,
    general_activity,
    interactions_with_other_people,
  }: {
    pain_impact_on_walking_ability?: ModifiedResidentForm['pain_impact_on_walking_ability'];

    general_activity?: ModifiedResidentForm['general_activity'];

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
              inputType="text-area"
              name="comment"
              label="Comment"
              placeholder="Comment"
            />
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);

const PainManagement = memo(() => {
  return (
    <MyFormWrapper title="4. Pain Management – Intervention Record">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            isCreatable
            label=" Interventions Applied"
            inputType="select"
            options={InterventionsApplied.map((e) => ({
              label: e,
              value: e,
            }))}
            name="pain_management.interventions_applied"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            inputType="text-area"
            label="Immediate Action Taken"
            name="pain_management.immediate_action_taken"
            placeholder="Describe any immediate actions taken, e.g., repositioned resident, administered medication, informed RN, etc"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            label="Effectiveness of the Intervention"
            inputType="select"
            options={EffectivenessIntervention.map((e) => ({
              label: e,
              value: e,
            }))}
            name="pain_management.effectiveness_of_the_interventions"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            inputType="text-area"
            label="Comment"
            name="pain_management.comment"
            placeholder="Comment"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});
