import { memo } from 'react';

import { InputFieldWrapper, MyFormWrapper, MyInput } from '@/components';

import { OralHealthAssessmentFormik, adlQuestions } from './helpers';

export default function OralHealthAssessment({
  isViewMode,
}: {
  isViewMode: boolean;
}) {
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
      <AssessmentSection isViewMode={isViewMode} />
      <InverventionStrategySection isViewMode={isViewMode} />
      <PersonCentredGoalSection isViewMode={isViewMode} />
    </div>
  );
}
// Assessment section
const AssessmentSection = memo(({ isViewMode }: { isViewMode: boolean }) => {
  return (
    <MyFormWrapper title="Assessment">
      <div className="flex flex-col gap-4">
        {adlQuestions?.map((values, key) => {
          return (
            <InputFieldWrapper key={key}>
              <MyInput
                isViewMode={isViewMode}
                isRequired
                inputType="select"
                name={values?.name}
                label={values?.label}
                options={values?.options?.map((e) => ({
                  label: e?.label,
                  value: e?.value,
                }))}
              />
            </InputFieldWrapper>
          );
        })}
      </div>
    </MyFormWrapper>
  );
});

// invervention and strategies section
const InverventionStrategySection = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    return (
      <MyFormWrapper title="Inverventions and strategies">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="select"
              isCreatable
              options={[
                'GP Notified for review',
                'Referral to Dentist/Oral Health Therapist',
                'Dentures Removed and Cleaned',
                'Oral Hygiene Provided',
                'Mouth Rinsed with water or Chlorhexidine',
                'Pain Relief Offered',
                'Care Escalated to RN',
                'NOK/Family Notified',
              ]?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Immediate Nursing Actions"
              name="data.immediate_nursing_actions"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              inputType="select"
              isCreatable
              isViewMode={isViewMode}
              options={[
                'Prefers specific toothpaste or mouthwash',
                'Wants to Brush own teeth independently',
                'Prefers Staff support for Oral Care',
                'Wants dentures left  in overnight',
                'Prefers Same-gender carer for Oral Care',
              ]?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Customer Wishes & Preferences"
              name="data.customer_wishes_preferences"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              inputType="select"
              isCreatable
              isViewMode={isViewMode}
              options={[
                'Brush teeth twice daily',
                'Clean dentures after meals',
                'Chlorhexidine rinse daily',
                'Apply lip balm',
                'Encourage fluids',
                'Use soft toothbrush',
                'Escalate to RN if concerned',
              ]?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Interventions & Strategies"
              name="data.interventions_strategies"
            />
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);
// person centered goals section
const PersonCentredGoalSection = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    return (
      <MyFormWrapper title="Person Centered Goals">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="select"
              isCreatable
              options={[
                'Daily Hygiene: Support brushing teeth twice daily to maintain oral cleanliness.',
                'Denture Care: Assist with daily denture cleaning and fitting.',
                'Monitoring: Check for mouth pain, ulcers, or gum issues during care.',
                'Hydration: Encourage fluids to prevent dry mouth.',
              ]?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Short Term Goals"
              name="data.short_term_goals"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="select"
              isCreatable
              options={[
                'Prevent Issues: Reduce risk of infections, gum disease, and tooth loss.',
                'Nutrition Support: Maintain chewing ability for safe eating and comfort.',
                'Dental Review: Ensure regular dental check-ups annually or as needed.',
                'Resident Involvement: Promote independence in oral care where possible.',
              ]?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Long-Term Goals"
              name="data.long_term_goals"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="select"
              isCreatable
              options={[
                'Prefers specific toothpaste or mouthwash',
                'Wants to Brush own teeth independently',
                'Prefers Staff support for Oral Care',
                'Wants dentures left  in overnight',
                'Prefers Same-gender carer for Oral Care',
              ]?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Interventions & Strategies"
              name="data.interventions_strategies"
            />
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);

export { OralHealthAssessmentFormik };
