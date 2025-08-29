import { memo } from 'react';

import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyFormWrapper,
  MyInput,
  ResidentDetails,
} from '@/components';

import {
  adverseConsequences,
  alternativeStrategies,
  behaviourDurationOptions,
  BehaviourSupportPlanFormik,
  careStrategies,
  effectivenessLevels,
  escalationSteps,
  medicationContinuationReasons,
  medicationReductionReasons,
  monitoringAndEscalation,
  monitoringOutcomes,
  newCareNeeds,
  ongoingNeedReasons,
  otherConsideredStrategies,
  outcomeAssessment,
  relatedIncidents,
  restrictiveDurationOnEachOccasionOptions,
  restrictivePracticefrequencyOptions,
  restrictivePracticeIntendedOutcomes,
  restrictivePracticeTriggers,
  warningSignsTriggers,
} from './helpers';
import { residents } from '@/utils/mock/residentData';

export default function MobilityTransferAssessment() {
  const onSubmit = () => {};
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={BehaviourSupportPlanFormik.initialValues({})}
      validationSchema={BehaviourSupportPlanFormik.validationSchema}
    >
      {({ values }) => {
        return (
          <Form className="flex flex-col gap-4">
            <ResidentDetails resident={residents[0]} />
            <PersonInformation />
            <BehaviourInformation />
            <CareStrategySection />
            <RestrictivePracticeSection
              can_medication_be_reduced_or_stopped={
                values?.restrictive_practice
                  ?.can_medication_be_reduced_or_stopped
              }
              ongoing_need={values?.restrictive_practice?.ongoing_need}
            />
            <ConsultationSection />
            <FormSubmitButton
              discardButton={{ label: 'Save in Progress' }}
              submitButton={{
                label: 'Completed',
              }}
            />
          </Form>
        );
      }}
    </Formik>
  );
}

// Section 1: Information about the person
const PersonInformation = memo(() => {
  return (
    <MyFormWrapper title="1. Information about the person">
      <InputFieldWrapper>
        <MyInput
          inputType="text-area"
          label="Include information / assessments relevant to understanding the person/ their changed behaviour. This should include information about the person’s past experience and life history – e.g. using the Lifestyle and Social History Questionnaire. It should also include information about known triggers and strategies to reduce / remove those triggers."
          name="person_description"
          placeholder="Eg: Linda, 72, has dementia and a history of growing up in a noisy household where shouting meant danger. She values quiet, calm environments and routine. Triggers include loud noises, sudden changes, and crowded spaces. Strategies like offering quiet spaces, providing notice before changes, and using calm voices help minimise her distress."
        />
      </InputFieldWrapper>
    </MyFormWrapper>
  );
});

// Section 2: Information about the behaviour
const BehaviourInformation = memo(() => {
  return (
    <MyFormWrapper title="2. Information about the behaviour">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            inputType="text-area"
            label="Include information / assessments relevant to understanding the person / their changed behaviour. This should include information about the person’s past experience and life history – e.g. using the Lifestyle and Social History Questionnaire. It should also include information about known triggers and strategies to reduce / remove those triggers."
            name="behaviour_info.description"
            placeholder="Eg: Linda becomes visibly distressed—crying, covering her ears, and attempting to leave—when exposed to loud noises or sudden changes. This links to past trauma and feeling overwhelmed. No restrictive practices are used. Strategies like moving her to a quieter space, using calm reassurance, and reducing environmental noise reduce her anxiety and support her well being."
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="date"
            showTime
            label="Date of Behaviour"
            name="behaviour_info.occurance.date"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="select"
            options={behaviourDurationOptions?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="Duration of behaviour"
            name="behaviour_info.occurance.duration"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            options={adverseConsequences?.map((e) => ({
              label: e,
              value: e,
            }))}
            inputType="select"
            isCreatable
            label="Adverse consequences"
            name="behaviour_info.occurance.adverse_consequences"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            options={relatedIncidents?.map((e) => ({
              label: e,
              value: e,
            }))}
            isCreatable
            inputType="select"
            label="Related incidents"
            name="behaviour_info.occurance.related_incidents"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            options={warningSignsTriggers?.map((e) => ({
              label: e,
              value: e,
            }))}
            isCreatable
            inputType="select"
            label="Warning signs / triggers"
            name="behaviour_info.occurance.warning_signs_triggers"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});

// Section 3: CareStrategySection
const CareStrategySection = memo(() => {
  return (
    <MyFormWrapper title="3. Information about the care strategies to address the changed behaviour">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            options={careStrategies?.map((e) => ({
              label: e,
              value: e,
            }))}
            isCreatable
            inputType="select"
            label="Best practice strategies that must be used or trialled before the restrictive practice is used"
            name="care_strategies.best_practice_strategies"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            options={effectivenessLevels?.map((e) => ({
              label: e,
              value: e,
            }))}
            isCreatable
            inputType="select"
            label="Effectiveness of the strategies?"
            name="care_strategies.effectiveness_of_strategies"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            options={monitoringOutcomes?.map((e) => ({
              label: e,
              value: e,
            }))}
            isCreatable
            inputType="select"
            label="Record of monitoring?"
            name="care_strategies.record_of_monitoring"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            options={alternativeStrategies?.map((e) => ({
              label: e,
              value: e,
            }))}
            isCreatable
            inputType="select"
            label="Other strategies that were used"
            name="care_strategies.other_strategies_used"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            options={otherConsideredStrategies?.map((e) => ({
              label: e,
              value: e,
            }))}
            isCreatable
            inputType="select"
            label="Other strategies that were considered"
            name="care_strategies.other_strategies_considered"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});

// Section 4: Restrictive practice
const RestrictivePracticeSection = memo(
  ({
    ongoing_need,
    can_medication_be_reduced_or_stopped,
  }: {
    ongoing_need: boolean;
    can_medication_be_reduced_or_stopped: boolean;
  }) => {
    return (
      <MyFormWrapper title="4. Information about the restrictive practice">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <MyInput
              isCreatable
              options={restrictivePracticeTriggers?.map((e) => ({
                label: e,
                value: e,
              }))}
              inputType="select"
              label="How will the restrictive practice be used?"
              name="restrictive_practice.how_used"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              isCreatable
              inputType="date"
              label="When did the restrictive practice begin to be used?"
              name="restrictive_practice.start_date"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              options={restrictiveDurationOnEachOccasionOptions?.map((e) => ({
                label: e,
                value: e,
              }))}
              isCreatable
              inputType="select"
              label="For how long is the restrictive practice used on each occasion?"
              name="restrictive_practice.duration"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              options={restrictivePracticefrequencyOptions?.map((e) => ({
                label: e,
                value: e,
              }))}
              isCreatable
              inputType="select"
              label="How frequently is the restrictive practice used?"
              name="restrictive_practice.duration_per_occasion"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              options={restrictivePracticeIntendedOutcomes?.map((e) => ({
                label: e,
                value: e,
              }))}
              isCreatable
              inputType="select"
              label="What is the intended outcome of the use of the restrictive practices? "
              name="restrictive_practice.intended_outcome"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              options={outcomeAssessment?.map((e) => ({
                label: e,
                value: e,
              }))}
              isCreatable
              inputType="select"
              label="Is the intended outcome being achieved through the use of the restrictive practice?"
              name="restrictive_practice.is_outcome_achieved"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              options={newCareNeeds?.map((e) => ({
                label: e,
                value: e,
              }))}
              isCreatable
              inputType="select"
              label="Are there any new care needs that arise out of the use of the restrictive practice?"
              name="restrictive_practice.new_care_needs"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              options={monitoringAndEscalation?.map((e) => ({
                label: e,
                value: e,
              }))}
              isCreatable
              inputType="select"
              label="How will ongoing use of the restrictive practice be monitored?"
              name="restrictive_practice.monitoring_method"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              options={escalationSteps?.map((e) => ({
                label: e,
                value: e,
              }))}
              isCreatable
              inputType="select"
              label="How will ongoing use of the restrictive practice be escalated?"
              name="restrictive_practice.escalation_method"
            />
          </InputFieldWrapper>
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
              label="Is There an Ongoing Need for the Restrictive Practice?"
              name="restrictive_practice.ongoing_need"
            />
          </InputFieldWrapper>
          {ongoing_need && (
            <InputFieldWrapper>
              <MyInput
                options={ongoingNeedReasons?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                inputType="select"
                label={
                  'Explain why there is an ongoing need for the restrictive practice.'
                }
                isCreatable
                name="restrictive_practice.on_going_need_description"
              />
            </InputFieldWrapper>
          )}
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
              inputType="radio"
              label="If Chemical Restraint Is Being Used, Can the Restraining Medication Be Reduced or Stopped?"
              name="restrictive_practice.can_medication_be_reduced_or_stopped"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              options={(can_medication_be_reduced_or_stopped
                ? medicationReductionReasons
                : medicationContinuationReasons
              )?.map((e) => ({
                label: e,
                value: e,
              }))}
              isCreatable
              inputType="select"
              label={
                can_medication_be_reduced_or_stopped
                  ? 'Why the Medication Can Be Reduced or Stopped?'
                  : 'Why the Medication Cannot Be Reduced or Stopped?'
              }
              name="restrictive_practice.can_medication_be_reduced_or_stopped_description"
            />
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);

// Section 5: Consultation & consent
const ConsultationSection = memo(() => {
  return (
    <MyFormWrapper title="5. Consultation & consent">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            inputType="text-area"
            label="Include a record of consent and a description of the consultation that you conducted with 
      the resident or the ‘restrictive practices substitute decision-maker's about
      the use or ongoing use of the restrictive practice. Also include information about any 
      consultation with any external services about the use of restrictive practices (e.g.
      DSA dementia consultants)."
            name="consultation"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});
