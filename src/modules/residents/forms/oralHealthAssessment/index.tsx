import { memo } from 'react';
import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyFormWrapper,
  MyInput,
  ResidentDetails,
} from '@/components';

import { OralHealthAssessmentFormik, adlQuestions } from './helpers';
import { residents } from '@/utils/mock/residentData';

export default function OralHealthAssessment() {
  const onSubmit = () => {};
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={OralHealthAssessmentFormik.initialValues({})}
      validationSchema={OralHealthAssessmentFormik.validationSchema}
    >
      <Form className="flex flex-col gap-4">
        <ResidentDetails resident={residents[0]} />
        <div>
          <MyInput
            isRequired
            name="date"
            inputType="date"
            label="Date of activity"
          />
        </div>
        <AssessmentSection />
        <InverventionStrategySection />
        <PersonCentredGoalSection />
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
// Assessment section
const AssessmentSection = memo(() => {
  return (
    <MyFormWrapper title="Assessment">
      <div className="flex flex-col gap-4">
        {adlQuestions?.map((values, key) => {
          return (
            <InputFieldWrapper key={key}>
              <MyInput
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
const InverventionStrategySection = memo(() => {
  return (
    <MyFormWrapper title="Inverventions and strategies">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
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
            name="immediate_nursing_actions"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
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
            label="Customer Wishes & Preferences"
            name="customer_wishes_preferences"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="select"
            isCreatable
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
            name="interventions_strategies"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});
// person centered goals section
const PersonCentredGoalSection = memo(() => {
  return (
    <MyFormWrapper title="Person Centered Goals">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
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
            name="short_term_goals"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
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
            name="long_term_goals"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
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
            name="interventions_strategies"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});
