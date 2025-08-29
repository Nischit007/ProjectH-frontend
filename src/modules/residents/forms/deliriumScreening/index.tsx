import { memo, useMemo } from 'react';
import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyFormWrapper,
  MyInput,
  ResidentDetails,
} from '@/components';
import type { DeliriumScreening } from '@/interfaces';

import {
  assignmentQuestions,
  CAMFields,
  DeliriumScreeningFormik,
} from './helpers';
import { residents } from '@/utils/mock/residentData';

export default function DeliriumScreening({
  view,
}: {
  view?: {
    id: string;
  };
}) {
  const isViewMode = !!view?.id;
  const dummyData: DeliriumScreening = {
    date: new Date('2025-08-28T10:00:00Z'),
    age: true,
    time: false,
    address: true,
    year: false,
    place_name: true,
    recognize_people: true,
    birth_date: true,
    world_war_2_end: false,
    pm_of_australia: false,
    count_backwards: true,
    clinical_interpretation: true,
    age_greater_than_70: true,
    visual_impairment: false,
    severe_illness: true,
    cognitive_impairment: true,
    dehydration: false,
    acute_onset_and_fluctuating_course: 1,
    inattention: 1,
    disorganised_thinking: 0,
    altered_level_of_consciousness: 'alert',
    has_deliruium_symptoms: true,
    medical_officer_notified: true,
  };
  const onSubmit = () => {};
  return (
    <Formik
      enableReinitialize
      onSubmit={onSubmit}
      initialValues={DeliriumScreeningFormik.initialValues(
        isViewMode ? dummyData : {}
      )}
      validationSchema={DeliriumScreeningFormik.validationSchema}
    >
      {({ values }) => (
        <Form className="flex flex-col gap-4">
          <ResidentDetails resident={residents[0]} />
          <div>
            <MyInput
              isViewMode={isViewMode}
              isRequired
              name="date"
              inputType="date"
              label="Date of activity"
            />
          </div>
          <AssessmentSecton isViewMode={isViewMode} values={values} />
          <ClinicalFollowUpSection isViewMode={isViewMode} />
          {values?.clinical_interpretation ? (
            <CAMSection isViewMode={isViewMode} />
          ) : (
            <DRATSection isViewMode={isViewMode} />
          )}
          {!isViewMode && (
            <FormSubmitButton
              discardButton={{ label: 'Save in Progress' }}
              submitButton={{
                label: 'Completed',
              }}
            />
          )}
        </Form>
      )}
    </Formik>
  );
}

const AssessmentSecton = memo(
  ({
    values,
    isViewMode,
  }: {
    values: Partial<DeliriumScreening>;
    isViewMode: boolean;
  }) => {
    const TotalScore = useMemo(() => {
      return [
        values?.age,
        values?.time,
        values?.address,
        values?.year,
        values?.place_name,
        values?.recognize_people,
        values?.birth_date,
        values?.world_war_2_end,
        values?.pm_of_australia,
        values?.count_backwards,
      ].filter((e) => e)?.length;
    }, [values]);

    return (
      <MyFormWrapper title="Abbreviated Mental Test Score (AMTS)">
        <div className="flex flex-col gap-4">
          {assignmentQuestions?.map((values, key) => {
            if (values && key == 2) {
              return (
                <InputFieldWrapper key={key}>
                  <div>
                    <div>
                      Question {key + 1}: [Give this address to the resident to
                      remember]
                    </div>
                    <b>"42 Market Street, Melbourne, VIC 3000"</b>
                  </div>
                </InputFieldWrapper>
              );
            }
            return (
              <InputFieldWrapper key={key}>
                <MyInput
                  isViewMode={isViewMode}
                  isRequired
                  inputType="radio"
                  name={values?.name || ''}
                  label={`Question ${key + 1}: ${values?.label}`}
                  radioOptions={values?.options?.map((e) => ({
                    label: e?.label,
                    value: e?.value,
                  }))}
                />
              </InputFieldWrapper>
            );
          })}
          <div className="flex items-center justify-between rounded-md bg-green-100 p-4">
            <span>Total Score: {TotalScore}/10 </span>
            <b>
              {TotalScore <= 7 && (
                <span className="text-red-500">
                  (**Cognitive imairment likely - complete DRAT.**)
                </span>
              )}
            </b>
          </div>
        </div>
      </MyFormWrapper>
    );
  }
);

const ClinicalFollowUpSection = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    return (
      <MyFormWrapper title="Clinical Follow-up Question">
        <div>
          <InputFieldWrapper>
            <div className="flex flex-col gap-2">
              <div>
                Does the person have a history of any recent or sudden change
                in:
                <ol>
                  <li>- Behaviour</li>
                  <li>- Cognition</li>
                  <li>- Loss of consciousnes</li>
                  <li>- Functional ability?</li>
                </ol>
              </div>
              <MyInput
                name="clinical_interpretation"
                inputType="radio"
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
              />
            </div>
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);

const DRATSection = memo(({ isViewMode }: { isViewMode: boolean }) => {
  return (
    <MyFormWrapper title="Delirium Risk Assessment Tool (DRAT)">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 bg-gray-200 p-2 text-xs">
          <b>Note:</b> The Delirium Risk Assessment Tool (DRAT) should be
          completed as part of routine clinical care on admission,
          pre-operatively, post-operatively, and when there is a change in
          behaviour. This tool helps identify individuals at risk of developing
          delirium so that appropriate monitoring and preventive measures can be
          implemented.
        </div>
        <InputFieldWrapper>
          <div className="flex flex-col gap-2">
            <span>
              Pre-Morbid Risk Factors{' '}
              <b>(Tick all that apply. Each factor indicates elevated risk.)</b>
            </span>
            <div className="flex flex-col gap-2">
              <MyInput
                isViewMode={isViewMode}
                inputType="checkbox"
                label="Age ≥ 70 years"
                name="age_greater_than_70"
              />
              <MyInput
                isViewMode={isViewMode}
                inputType="checkbox"
                label="Visual impairment (e.g., unable to read large print on a newspaper with glasses)"
                name="visual_impairment"
              />
              <MyInput
                isViewMode={isViewMode}
                inputType="checkbox"
                label="Severe illness (as assessed by nursing staff; includes physical or mental illness such as depression)"
                name="severe_illness"
              />
              <div>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="checkbox"
                  label="Cognitive impairment:"
                  name="cognitive_impairment"
                />
                <div className="ml-6 flex flex-col">
                  <span> {`- AMTS < 7/10, or`}</span>
                  <span> {`- MMSE < 25/30, or`}</span>
                  <span>
                    {`- Documented history of memory or cognitive decline`}
                  </span>
                </div>
              </div>

              <MyInput
                isViewMode={isViewMode}
                inputType="checkbox"
                label="Dehydration (indicators may include: concentrated or scanty urine, fever, thirst, dry mucous membranes, or elevated creatinine/urea)"
                name="dehydration"
              />
            </div>
          </div>
        </InputFieldWrapper>
        <div className="flex flex-col gap-1 bg-gray-200 p-2 text-xs">
          <b>Interpretation</b>
          <p>
            If the patient is ≥ 70 years and has at least one of the above risk
            factors ticked, they are considered at risk of developing delirium.
          </p>
          <b>
            Additional Risk Warnings (These do not score but increase
            vulnerability. Monitor closely.)
          </b>
          <div className="flex flex-col gap-1">
            {[
              'Mechanical restraint',
              'Malnutrition',
              'Addition of three or more new medications within 24 hours',
              'Presence of an Indwelling Catheter (IDC)',
              'Any iatrogenic event (e.g., invasive procedure, infection, complication, or fall)',
            ]?.map((e) => (
              <span key={e}>- {e}</span>
            ))}
          </div>
          <div>
            <b>Assessor Note:</b>
            <p>
              Patients identified as high risk should be closely monitored and
              appropriate preventive strategies initiated, such as ensuring
              hydration, reorientation, use of sensory aids, and promoting sleep
              hygiene. If there is a change in behaviour, recommended
              investigations include the Confusion Assessment Method (CAM),
              medical review, history (including family input), physical
              examination, medication review, blood tests, and MSU.
            </p>
          </div>
        </div>
      </div>
    </MyFormWrapper>
  );
});

const CAMSection = memo(({ isViewMode }: { isViewMode: boolean }) => {
  return (
    <MyFormWrapper title="CONFUSION ASSESSMENT METHOD (CAM)">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 bg-gray-200 p-2 text-xs">
          The CAM is a validated tool used to assist in the differential
          diagnosis of delirium. It should be applied to any older person who
          appears disoriented, confused, or who exhibits any change in behaviour
          or level of consciousness (LOC). The CAM must be used alongside a
          formal cognitive assessment (e.g. AMTS or MMSE), good clinical
          judgment, and baseline cognitive information from carers, family,
          community, or residential aged care services.
        </div>
        {CAMFields?.map((e, key) => {
          return (
            <InputFieldWrapper key={key}>
              <div className="flex flex-col gap-1">
                <span className="font-medium">
                  {key + 1}. {e?.title}
                </span>
                <p>{e?.description}</p>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="radio"
                  name={e?.name}
                  label={e?.subDescription}
                  radioOptions={e?.options}
                />
              </div>
            </InputFieldWrapper>
          );
        })}
        <div className="flex flex-col gap-1 bg-gray-200 p-2 text-xs">
          <b>CAM Diagnostic Rule</b>
          <div className="flex flex-col gap-1">
            <span>Delirium is considered present if:</span>
            <div className="flex flex-col">
              <span>- Features 1 and 2 are both present, and</span>
              <span>- Either feature 3 or 4 is present</span>
            </div>
          </div>
        </div>
        <InputFieldWrapper>
          <div className="flex flex-col gap-2">
            <b>Delirium Outcome & Action Taken</b>
            <MyInput
              radioOptions={[
                {
                  label: 'Not Present',
                  value: false,
                },
                {
                  label: 'Present',
                  value: true,
                },
              ]}
              isViewMode={isViewMode}
              inputType="radio"
              label="Deliruium Symptoms"
              name="has_deliruium_symptoms"
            />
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
              inputType="radio"
              label="Medical Officer Notified?"
              name="medical_officer_notified"
            />
          </div>
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});
