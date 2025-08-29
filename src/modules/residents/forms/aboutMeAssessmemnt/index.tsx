import { memo } from 'react';

import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyFormWrapper,
  MyInput,
  ResidentDetails,
} from '@/components';

import { AboutMeAssessmentFormik, allOptions } from './helpers';
import { residents } from '@/utils/mock/residentData';

export default function AboutMeAssessment() {
  const onSubmit = () => {};
  const dummyResident = residents[0];
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={AboutMeAssessmentFormik.initialValues({})}
      validationSchema={AboutMeAssessmentFormik.validationSchema}
    >
      <Form className="flex flex-col gap-4">
        <ResidentDetails resident={dummyResident} />
        <div>
          <MyInput name="date" label="Date" inputType="date" />
        </div>
        <DailyLifeSection />
        <PreferenceComfortSection />
        <HistoryValuesRelationshipSection />
        <FormSubmitButton
          discardButton={{ label: 'Save in Progress' }}
          submitButton={{
            label: 'Completed',
          }}
        />
      </Form>
    </Formik>
  );
}

// Daily life
const DailyLifeSection = memo(() => {
  return (
    <MyFormWrapper title="About me">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            isCreatable
            name="good_day_includes"
            inputType="select"
            options={allOptions?.goodDayIncludes?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="A good day for me includes:"
          />
        </InputFieldWrapper>
        <div className="flex flex-col gap-2">
          <span>My preferred daily routines are:</span>
          <InputFieldWrapper>
            <div className="flex flex-col gap-4">
              <MyInput
                name="preferred_morning_routine"
                inputType="select"
                options={allOptions?.preferredMorningRoutine?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                label="Morning - I start my day"
              />
              <MyInput
                name="preferred_afternoon_routine"
                inputType="select"
                options={allOptions?.preferredAfternoonRoutine?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                label="Afternoon - I like to"
              />

              <MyInput
                name="preferred_evening_routine"
                inputType="select"
                options={allOptions?.preferredAfternoonRoutine?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                label="Evening - I like to"
              />

              <MyInput
                name="preferred_night_routine"
                inputType="select"
                options={allOptions?.preferredNightRoutine?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                label="Night - I end my day"
              />
            </div>
          </InputFieldWrapper>
        </div>
      </div>
    </MyFormWrapper>
  );
});

// Preference and Comfort
const PreferenceComfortSection = memo(() => {
  return (
    <MyFormWrapper title="Preference and Comfort">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            name="physical_comfort"
            inputType="select"
            options={allOptions?.physicalComfort?.map((e) => ({
              label: e,
              value: e,
            }))}
            isCreatable
            label="I am physically more comfortable when:"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isCreatable
            name="dislikes"
            inputType="select"
            options={allOptions?.dislikes?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="I dislike"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            name="when_upset_or_uncomfortable"
            inputType="select"
            isCreatable
            options={allOptions?.whenUpsetOrUncomfortable?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="When I’m feeling upset or uncomfortable, I might"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            name="how_to_comfort"
            inputType="select"
            isCreatable
            options={allOptions?.howToComfort?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="What you can do to comfort me or put me at ease is"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            name="worries_and_fears"
            inputType="select"
            isCreatable
            options={allOptions?.worriesAndFears?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="I am worried or frightened by"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});

// HistoryValuesRelationshipSection
const HistoryValuesRelationshipSection = memo(() => {
  return (
    <MyFormWrapper title="History, Values and relationship">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            name="high_points"
            inputType="select"
            options={allOptions?.highPoints?.map((e) => ({
              label: e,
              value: e,
            }))}
            isCreatable
            label="My high points in life are"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isCreatable
            name="low_points"
            inputType="select"
            options={allOptions?.lowPoints?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="My low points in life are"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            name="best_known_for"
            inputType="select"
            isCreatable
            options={allOptions?.bestKnownFor?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="Things that I am good at / best known for"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            name="beliefs_and_practices"
            inputType="select"
            isCreatable
            options={allOptions?.beliefsAndPractices?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="What I believe and practice is"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            name="how_time_is_spent"
            inputType="select"
            isCreatable
            options={allOptions?.howTimeIsSpent?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="How I spent my time"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            name="where_lived"
            inputType="select"
            isCreatable
            options={allOptions?.whereLived?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="Where I grew up / lived"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            name="who_spent_time_with"
            inputType="select"
            isCreatable
            options={allOptions?.whoSpentTimeWith?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="Who I spent my time with"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            name="who_knows_me_best"
            inputType="select"
            isCreatable
            options={allOptions?.whoKnowsMeBest?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="Who knows me best are"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});
