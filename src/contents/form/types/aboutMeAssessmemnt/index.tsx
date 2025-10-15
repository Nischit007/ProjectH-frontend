import { memo } from 'react';

import { InputFieldWrapper, MyFormWrapper, MyInput } from '@/components';

import { AboutMeAssessmentFormik, allOptions } from './helpers';

export default function AboutMeAssessment({
  isViewMode,
}: {
  isViewMode: boolean;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <MyInput
          isViewMode={isViewMode}
          name="date"
          label="Date"
          inputType="date"
        />
      </div>
      <DailyLifeSection isViewMode={isViewMode} />
      <PreferenceComfortSection isViewMode={isViewMode} />
      <HistoryValuesRelationshipSection isViewMode={isViewMode} />
    </div>
  );
}

// Daily life
const DailyLifeSection = memo(({ isViewMode }: { isViewMode: boolean }) => {
  return (
    <MyFormWrapper title="About me">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            isCreatable
            name="data.good_day_includes"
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
                isViewMode={isViewMode}
                name="data.preferred_morning_routine"
                inputType="select"
                options={allOptions?.preferredMorningRoutine?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                label="Morning - I start my day"
              />
              <MyInput
                isViewMode={isViewMode}
                name="data.preferred_afternoon_routine"
                inputType="select"
                options={allOptions?.preferredAfternoonRoutine?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                label="Afternoon - I like to"
              />

              <MyInput
                isViewMode={isViewMode}
                name="data.preferred_evening_routine"
                inputType="select"
                options={allOptions?.preferredAfternoonRoutine?.map((e) => ({
                  label: e,
                  value: e,
                }))}
                label="Evening - I like to"
              />

              <MyInput
                isViewMode={isViewMode}
                name="data.preferred_night_routine"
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
const PreferenceComfortSection = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    return (
      <MyFormWrapper title="Preference and Comfort">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.physical_comfort"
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
              name="data.dislikes"
              isViewMode={isViewMode}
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
              isViewMode={isViewMode}
              name="data.when_upset_or_uncomfortable"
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
              isViewMode={isViewMode}
              name="data.how_to_comfort"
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
              isViewMode={isViewMode}
              name="data.worries_and_fears"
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
  }
);

// HistoryValuesRelationshipSection
const HistoryValuesRelationshipSection = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    return (
      <MyFormWrapper title="History, Values and relationship">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.high_points"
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
              isViewMode={isViewMode}
              isCreatable
              name="data.low_points"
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
              isViewMode={isViewMode}
              name="data.best_known_for"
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
              isViewMode={isViewMode}
              name="data.beliefs_and_practices"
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
              isViewMode={isViewMode}
              name="data.how_time_is_spent"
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
              isViewMode={isViewMode}
              name="data.where_lived"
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
              isViewMode={isViewMode}
              name="data.who_spent_time_with"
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
              isViewMode={isViewMode}
              name="data.who_knows_me_best"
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
  }
);

export { AboutMeAssessmentFormik };
