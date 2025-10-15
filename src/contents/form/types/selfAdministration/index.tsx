import { memo } from 'react';

import { FieldArray, useFormikContext } from 'formik';

import {
  InputFieldWrapper,
  MyButton,
  MyFormWrapper,
  MyInput,
  MyTable,
} from '@/components';
import {
  AppIcon,
  type Form,
  type ITableColumns,
  type SelfAdministrationForm,
} from '@/interfaces';

import { SelfAdministrationFormik, allOptions } from './helpers';

export default function SelfAdministration({
  isViewMode,
}: {
  isViewMode: boolean;
}) {
  const {
    values: { data: values },
  } = useFormikContext<Form<SelfAdministrationForm>>();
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
      <SelfMedicationSection
        isViewMode={isViewMode}
        prefers_to_self_administer={values?.prefers_to_self_administer}
        medications={values?.medications}
      />

      <ResidentCapabilityAssessmentSection
        isViewMode={isViewMode}
        can_identify_expiration_or_missed_dose={
          values?.can_identify_expiration_or_missed_dose
        }
        can_open_and_pour={values?.can_open_and_pour}
        can_read_labels={values?.can_read_labels}
        can_recall_dose={values?.can_recall_dose}
        can_swallow_medication_correctly={
          values?.can_swallow_medication_correctly
        }
        demonstrates_safe_storage={values?.demonstrates_safe_storage}
        knows_when_to_report_side_effects={
          values?.knows_when_to_report_side_effects
        }
        understands_purpose={values?.understands_purpose}
      />
      <CognitiveAssessmentSection
        isViewMode={isViewMode}
        relevant_diagnoses_present={values?.relevant_diagnoses_present}
        requires_support={values?.requires_support}
      />

      <EnvironmentalSafetySection
        isViewMode={isViewMode}
        has_environment_checked={values?.has_environment_checked}
      />
      <ConsentAgreementSection
        isViewMode={isViewMode}
        understand_risks_and_responsibilities={
          values?.understand_risks_and_responsibilities
        }
        family_guardian_details={!!values?.family_guardian_details?.informed}
        resident_consent_provided={values?.resident_consent?.provided}
      />
      <ClinicalReviewSection isViewMode={isViewMode} />
    </div>
  );
}

// SelfMedicationSection
const SelfMedicationSection = memo(
  ({
    prefers_to_self_administer,
    medications,
    isViewMode,
  }: {
    prefers_to_self_administer: boolean;
    isViewMode: boolean;

    medications?: SelfAdministrationForm['medications'];
  }) => {
    return (
      <MyFormWrapper title="Self-Mdeication Preference">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.prefers_to_self_administer"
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
              label="Does the resident prefer to self-administer any medications?"
            />
          </InputFieldWrapper>
          {prefers_to_self_administer && (
            <div className="flex flex-col gap-1">
              <span className="text-brand-blue font-medium">Medications</span>
              <InputFieldWrapper>
                <div className="flex flex-col gap-4">
                  <FieldArray name="data.medications">
                    {({ insert, remove, push }) => {
                      const TableCoumns: ITableColumns<any>[] = [
                        {
                          title: 'Name',
                          render: (value, record, key) => {
                            return (
                              <MyInput
                                isViewMode={isViewMode}
                                placeholder="Eg: Nims"
                                name={`data.medications.${key}.name`}
                              />
                            );
                          },
                        },
                        {
                          title: 'Dose',
                          render: (value, record, key) => {
                            return (
                              <MyInput
                                isViewMode={isViewMode}
                                placeholder="Eg: 500mg, twice daily, oral"
                                name={`data.medications.${key}.dose_frequency_route`}
                              />
                            );
                          },
                        },
                        {
                          title: 'Storage Location',
                          render: (value, record, key) => {
                            return (
                              <div className="w-[300px]">
                                <MyInput
                                  isViewMode={isViewMode}
                                  isCreatable
                                  options={allOptions.storageLocations?.map(
                                    (e) => ({
                                      label: e,
                                      value: e,
                                    })
                                  )}
                                  inputType="select"
                                  name={`data.medications.${key}.storage_location`}
                                />
                              </div>
                            );
                          },
                        },
                        {
                          title: 'Action',
                          render: (value, record, key) => {
                            return (
                              <div className="flex items-center gap-2">
                                <MyButton
                                  variant="outlined"
                                  size="middle"
                                  color="primary"
                                  onClick={() =>
                                    insert(
                                      key + 1,
                                      SelfAdministrationFormik.medicationValue()
                                    )
                                  }
                                  iconType={AppIcon.ADD}
                                />
                                <MyButton
                                  onClick={() => remove(key)}
                                  variant="outlined"
                                  size="middle"
                                  color="red"
                                  iconType={AppIcon.DELETE}
                                />
                              </div>
                            );
                          },
                        },
                      ];
                      return (
                        <div>
                          <MyTable
                            columns={TableCoumns}
                            data={medications || []}
                          />
                          {!medications?.length && (
                            <MyButton
                              size="middle"
                              onClick={() =>
                                push(SelfAdministrationFormik.medicationValue())
                              }
                              name="Add Medications"
                              iconType={AppIcon.ADD}
                              variant="outlined"
                            />
                          )}
                        </div>
                      );
                    }}
                  </FieldArray>
                </div>
              </InputFieldWrapper>
            </div>
          )}
        </div>
      </MyFormWrapper>
    );
  }
);

// Resident Capability Assessment Section
const ResidentCapabilityAssessmentSection = memo(
  ({
    understands_purpose,
    can_open_and_pour,
    can_read_labels,
    can_recall_dose,
    demonstrates_safe_storage,
    can_identify_expiration_or_missed_dose,
    knows_when_to_report_side_effects,
    can_swallow_medication_correctly,
    isViewMode,
  }: {
    understands_purpose: boolean;
    can_open_and_pour: boolean;
    can_read_labels: boolean;
    can_recall_dose: boolean;
    demonstrates_safe_storage: boolean;
    can_identify_expiration_or_missed_dose: boolean;
    knows_when_to_report_side_effects: boolean;
    can_swallow_medication_correctly: boolean;
    isViewMode: boolean;
  }) => {
    const totalScore = [
      understands_purpose,
      can_open_and_pour,
      can_read_labels,
      can_recall_dose,
      demonstrates_safe_storage,
      can_identify_expiration_or_missed_dose,
      knows_when_to_report_side_effects,
      can_swallow_medication_correctly,
    ]?.filter((e) => e).length;
    const options = [
      {
        label:
          'Understands the purpose and potential side effects of their medications',
        name: 'data.understands_purpose',
      },
      {
        label:
          'Can open medication containers and pours the correct dosage independently',
        name: 'data.can_open_and_pour',
      },
      {
        label:
          'Can read medication labels and identifies their name on the bottle or drawer',
        name: 'data.can_read_labels',
      },
      {
        label:
          'Can recall the correct dose and timing, and knows the exact dosage of each medication',
        name: 'data.can_recall_dose',
      },
      {
        label:
          'Demonstrates safe storage practices (e.g., secure, appropriate, and accessible)',
        name: 'data.demonstrates_safe_storage',
      },
      {
        label:
          'Can identify when a medication is expired or a dose has been missed',
        name: 'data.can_identify_expiration_or_missed_dose',
      },
      {
        label:
          'Knows when to report medication-related side effects or adverse reactions',
        name: 'data.knows_when_to_report_side_effects',
      },
      {
        label:
          'Puts medication in mouth correctly and obtains adequate fluid to swallow the medication',
        name: 'data.can_swallow_medication_correctly',
      },
    ];

    return (
      <MyFormWrapper title="Resident Capability Assessment Section">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <div>
              {options?.map((e, key) => {
                return (
                  <MyInput
                    isViewMode={isViewMode}
                    key={key}
                    name={e?.name}
                    inputType="checkbox"
                    label={e?.label}
                  />
                );
              })}
            </div>
          </InputFieldWrapper>
          <div className="flex flex-col rounded-md bg-green-50 p-2">
            <span className="font-medium text-green-500">
              Scored: {totalScore} out of {options?.length}
            </span>
            <span className="text-sm">
              {totalScore == options?.length
                ? 'Resident is safe for administering the medication independently.'
                : `Resident is at high risk if they prefer to administer the medication by self.`}
            </span>
          </div>
        </div>
      </MyFormWrapper>
    );
  }
);

// Cognitive Assessment section
const CognitiveAssessmentSection = memo(
  ({
    relevant_diagnoses_present,
    requires_support,
    isViewMode,
  }: {
    relevant_diagnoses_present: boolean;
    requires_support: boolean;
    isViewMode: boolean;
  }) => {
    return (
      <MyFormWrapper title="Cognitive/Physical Assessment and Support">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.is_cognitively_able"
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
              label="Is the resident cognitively able to make informed decisions?"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.has_manual_dexterity_and_vision"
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
              label="Does the resident have the manual dexterity and vision required to manage medications independently?"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.has_mobility_issues"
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
              label="Are there any mobility or coordination issues that may impact safe self-administration?"
            />
          </InputFieldWrapper>
          <div className="flex flex-col gap-2">
            <span className="text-brand-blue font-medium">
              Relevant Diagnoses
            </span>
            <InputFieldWrapper>
              <div className="flex flex-col gap-2">
                <MyInput
                  isViewMode={isViewMode}
                  name="data.relevant_diagnoses_present"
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
                  label="Are there any relevant diagnoses that may impact the resident’s ability to self-administer medication?"
                />
                {relevant_diagnoses_present && (
                  <MyInput
                    isViewMode={isViewMode}
                    placeholder="E.g., dementia, Parkinson’s disease, arthritis, stroke"
                    name="data.relevant_diagnoses"
                    label="Please specifiy"
                  />
                )}
              </div>
            </InputFieldWrapper>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-brand-blue font-medium">
              Support Requirements
            </span>
            <InputFieldWrapper>
              <div className="flex flex-col gap-2">
                <MyInput
                  isViewMode={isViewMode}
                  name="data.requires_support"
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
                  label="Does the resident require or prefer support for self-medication administration?"
                />
                {requires_support && (
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.support_required"
                    inputType="select"
                    isCreatable
                    options={allOptions.supportRequired?.map((e) => ({
                      label: e,
                      value: e,
                    }))}
                    label="Select all types of support required or preferred by the resident:"
                  />
                )}
              </div>
            </InputFieldWrapper>
          </div>
        </div>
      </MyFormWrapper>
    );
  }
);

// Environmental and Safety check section
const EnvironmentalSafetySection = memo(
  ({
    has_environment_checked,
    isViewMode,
  }: {
    has_environment_checked: boolean;
    isViewMode: boolean;
  }) => {
    return (
      <MyFormWrapper title="Environmental and Safety Checks">
        <InputFieldWrapper>
          <div className="flex flex-col gap-4">
            <MyInput
              isViewMode={isViewMode}
              name="data.has_environment_checked"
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
              label="Has the environmental and safety check been completed?"
            />
            {has_environment_checked && (
              <div className="flex flex-col gap-1">
                <span>
                  Please confirm the following safety standards are met:
                </span>
                <div>
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.meds_stored_safely"
                    inputType="checkbox"
                    label="Medications are stored safely and securely"
                  />
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.no_risk_to_others"
                    inputType="checkbox"
                    label="There is no risk to other residents"
                  />
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.is_compliant_with_policy"
                    inputType="checkbox"
                    label="Medication storage is compliant with facility policy"
                  />
                </div>
              </div>
            )}
            <MyInput
              isViewMode={isViewMode}
              name="data.comments"
              inputType="text-area"
              placeholder="Note any environmental concerns, safety risks, or required corrective actions."
              label="Comments"
            />
          </div>
        </InputFieldWrapper>
      </MyFormWrapper>
    );
  }
);

// Consent and Agreement
const ConsentAgreementSection = memo(
  ({
    resident_consent_provided,
    family_guardian_details,
    understand_risks_and_responsibilities,
    isViewMode,
  }: {
    resident_consent_provided: boolean;
    family_guardian_details: boolean;
    isViewMode: boolean;

    understand_risks_and_responsibilities: boolean;
  }) => {
    return (
      <MyFormWrapper title="Consent & Agreement">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <div className="flex flex-col gap-4">
              <MyInput
                isViewMode={isViewMode}
                name="data.resident_consent.provided"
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
                label="Has the resident provided informed consent to self-administer their medications?"
              />
              {resident_consent_provided ? (
                <>
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.resident_consent.date_and_time"
                    inputType="date"
                    showTime
                    label="Date and Time consent was provided"
                  />
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.resident_consent.how_obtained"
                    inputType="text-area"
                    placeholder="E.g., verbal discussion with RN, written form, witnessed conversation"
                    label="How was consent obtained?"
                  />
                </>
              ) : (
                <div className="rounded-md bg-gray-100 p-2">
                  Note: Resident may not be able to provide consent due to poor
                  capacity. If "No", proceed to family/guardian involvement
                  section
                </div>
              )}
            </div>
          </InputFieldWrapper>

          <InputFieldWrapper>
            <div className="flex flex-col gap-4">
              <MyInput
                isViewMode={isViewMode}
                name="data.family_guardian_details.informed"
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
                label="Has a family member or guardian been informed and involved (if applicable)?"
              />
              {family_guardian_details ? (
                <div className="flex flex-col gap-2">
                  <span className="text-brand-blue font-medium">
                    Guardain Details
                  </span>
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.family_guardian_details.name"
                    inputType="text"
                    label="Name"
                    placeholder="Enter guardain name"
                  />
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.family_guardian_details.relationship"
                    inputType="text"
                    placeholder="Enter relationship to resident"
                    label="Relationship to resident"
                  />
                  <MyInput
                    isViewMode={isViewMode}
                    name="data.family_guardian_details.date_and_time"
                    inputType="date"
                    showTime
                    label="Date and Time consent was provided"
                  />
                  <MyInput
                    isViewMode={isViewMode}
                    placeholder=" E.g., phone call with RN, signed care planning document, case conference"
                    name="data.family_guardian_details.how_obtained"
                    inputType="text-area"
                    label="How was consent obtained?"
                  />
                </div>
              ) : (
                <></>
              )}
            </div>
          </InputFieldWrapper>

          <InputFieldWrapper>
            <div className="flex flex-col gap-2">
              <MyInput
                isViewMode={isViewMode}
                name="data.understand_risks_and_responsibilities"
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
                label=" Do both the resident and/or family member or guardian understand the risks and responsibilities associated with self-medication?"
              />
              {understand_risks_and_responsibilities && (
                <MyInput
                  isViewMode={isViewMode}
                  name="data.further_education_required"
                  inputType="text-area"
                  placeholder="E.g., Resident requires support to understand side effects, missed doses, or safe storage. Family education session recommended."
                  label="Further Education and Awareness Required"
                />
              )}
            </div>
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);

// Clinical Review section
const ClinicalReviewSection = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    return (
      <MyFormWrapper title="Clinical Review & Final Decision">
        <div className="flex flex-col gap-4">
          <div>
            To be completed by the General Practitioner (GP) or Managers upon
            review of the entire assessment.
          </div>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.assessment_reviewed_in_full"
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
              label="Has the assessment been reviewed in full?"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.final_decision"
              inputType="select"
              options={allOptions?.finalDecisions?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Final decision on resident’s ability to self-administer medication:"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.justification"
              placeholder="E.g. resident demonstrates capacity and physical ability, or supervision required due to mild cognitive impairment"
              inputType="text-area"
              label={'Justification / Clinical Comments:'}
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              name="data.follow_up_date"
              inputType="date"
              label={'Follow-up or Review Date (if applicable)'}
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <div className="flex flex-col gap-2">
              <span className="text-brand-blue font-medium">
                Name and Role of Reviewer
              </span>
              <MyInput
                isViewMode={isViewMode}
                placeholder="Enter name"
                name="data.reviewer_name"
                label={'Name'}
              />
              <MyInput
                isCreatable
                isViewMode={isViewMode}
                name="data.reviewer_role"
                label={'Role'}
                inputType="select"
                options={allOptions?.roles?.map((e) => ({
                  label: e,
                  value: e,
                }))}
              />
            </div>
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);

export { SelfAdministrationFormik };
