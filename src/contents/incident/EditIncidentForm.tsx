import { memo, useEffect, useState } from 'react';
import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  MyButton,
  MyFormWrapper,
  MyInput,
  MyModal,
} from '@/components';

import { decodeResidentOptions } from '@/utils';
import {
  AppIcon,
  AsyncState,
  IncidentType,
  SIRSPriority,
  type StepController,
} from '@/interfaces';
import { useIncidentApi, useOptionApi } from '@/apiHooks';

import {
  ContributingFactorsOptions,
  IncidentEnvironmentOptions,
  IncidentFormik,
  IncidentLocations,
  IncidentSeverityOptions,
  IncidentTypeClassification,
  MedicalAttentions,
  PreIncidentConditionChangeOptions,
  SIRSCategory,
} from './helpers';

export default function EditIncidentContent({
  isViewMode,
  editId,
  onSuccessHandler,
  onCloseHandler,
  stepController,
}: {
  isViewMode?: boolean;
  editId?: string;
  stepController?: StepController;
  onCloseHandler?: () => void;
  onSuccessHandler?: () => void;
}) {
  const [isOpen, setOpen] = useState(editId || false);
  const { editHandler, getDetailsHander, details, detailsState } =
    useIncidentApi();
  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        onClose();
        typeof onSuccessHandler === 'function' && onSuccessHandler();
      },
      onError: async () => {},
    });
  };

  useEffect(() => {
    if (!editId) return;
    getDetailsHander(editId);
  }, [editId]);
  const onClose = () => {
    setOpen(false);
    typeof onCloseHandler == 'function' && onCloseHandler();
  };
  return (
    <>
      {!editId && (
        <MyButton
          onClick={() => setOpen(true)}
          iconType={AppIcon.ADD}
          name="Create"
          color="primary"
          size="middle"
        />
      )}
      {isOpen && (
        <MyModal
          stepConroller={isViewMode ? stepController : undefined}
          onCancel={onClose}
          title={`${isViewMode ? 'View' : editId ? 'Edit' : 'New'}  Incident`}
        >
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={IncidentFormik.initialValues(editId ? details : {})}
            validationSchema={IncidentFormik?.validationSchema}
          >
            {({ values, setFieldValue }) => {
              if (editId && detailsState == AsyncState.LOADING) {
                return <span className="text-center text-sm">Loading...</span>;
              }
              return (
                <Form className="flex flex-col gap-4">
                  <GeneralSection
                    isViewMode={!!isViewMode}
                    setFieldValue={setFieldValue}
                    severity_level={values?.severity_level}
                    incident_type={values?.incident_type}
                    medical_attention_administered={
                      values?.medical_attention_administered
                    }
                    sirs_applicable={values?.sirs_applicable}
                    sirs_priority_level={values?.sirs_priority_level}
                    witness={values?.witness}
                  />
                  <IncidentSummerySection
                    isViewMode={!!isViewMode}
                    had_pre_incident_condition_change={
                      values?.had_pre_incident_condition_change
                    }
                  />
                  <CorrectiveActionSection
                    isViewMode={!!isViewMode}
                    corrective_actions_required={
                      values?.corrective_actions_required
                    }
                    manager_informed={values?.manager_informed}
                  />
                  <ContributingFactors
                    isViewMode={!!isViewMode}
                    root_cause_eliminated={values?.root_cause_eliminated}
                    root_cause_identified={values?.root_cause_identified}
                  />
                  <SignOffSection
                    isViewMode={!!isViewMode}
                    follow_up_required={values?.follow_up_required}
                  />
                  {!isViewMode && (
                    <FormSubmitButton
                      discardButton={{
                        onClick: onClose,
                      }}
                    />
                  )}
                </Form>
              );
            }}
          </Formik>
        </MyModal>
      )}
    </>
  );
}
// General section
const GeneralSection = memo(
  ({
    setFieldValue,
    witness,
    medical_attention_administered,
    sirs_applicable,
    incident_type,
    sirs_priority_level,
    severity_level,
    isViewMode,
  }: {
    witness: boolean;
    medical_attention_administered: boolean;
    sirs_applicable: boolean;
    incident_type: IncidentType;
    sirs_priority_level: SIRSPriority;
    severity_level: string;
    isViewMode: boolean;
    setFieldValue: (fieldName: string, value: string) => void;
  }) => {
    const { resident } = useOptionApi();
    return (
      <div className="flex flex-col gap-4">
        <MyInput
          name="resident_id"
          inputType="select"
          isRequired
          isViewMode={isViewMode}
          placeholder={'Select resident'}
          label="Resident"
          options={decodeResidentOptions(resident?.list)}
        />
        <MyInput
          isRequired
          inputType="date"
          showTime
          maxDate={new Date()}
          isViewMode={isViewMode}
          name="date"
          label="Date & Time of Incident"
        />
        <MyInput
          isRequired
          inputType="select"
          options={IncidentLocations?.map((e) => ({
            label: e,
            value: e,
          }))}
          isViewMode={isViewMode}
          placeholder="Select location"
          name="location_description"
          label="Location of Incident"
        />
        <div className="flex flex-col gap-2">
          <span className="text-sm">
            Incident Severity <span className="text-red-500">*</span>
          </span>
          <div className="flex flex-col gap-2">
            {IncidentSeverityOptions?.map((e, key) => {
              const isSelected = severity_level == e?.value;
              return (
                <button
                  type="button"
                  onClick={() =>
                    !isViewMode && setFieldValue('severity_level', e?.value)
                  }
                  key={key}
                  className={`${isSelected ? 'border-brand-blue bg-brand-blue/5' : 'border-layout-border'} cursor-pointer rounded-md border p-2`}
                >
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-medium">{e?.label}</span>
                    <p className="text-text-secondary text-left text-xs">
                      {e?.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <MyInput
          inputType="select"
          isViewMode={isViewMode}
          options={[
            {
              label: 'Fall',
              value: IncidentType.FALL,
            },
            {
              label: 'Skin & Wound',
              value: IncidentType.SKIN_WOUND,
            },
            {
              label: 'Medication',
              value: IncidentType.MEDICATION,
            },
            {
              label: 'Behavioural / Psychological',
              value: IncidentType.BEHAVIOURAL_PSYCHOLOGICAL,
            },
            {
              label: 'Environmental / Facility',
              value: IncidentType.ENVIRONMENTAL_FACILITY,
            },
            {
              label: 'Financial / Administrative',
              value: IncidentType.FINANCIAL_ADMINISTRATIVE,
            },
          ]}
          isRequired
          placeholder="Select incident type"
          name="incident_type"
          label="Incident Type (select all that apply)"
        />
        {incident_type && (
          <MyInput
            isViewMode={isViewMode}
            inputType="select"
            options={IncidentTypeClassification?.[incident_type]?.map((e) => ({
              label: e,
              value: e,
            }))}
            isRequired
            placeholder="Select incident classification"
            name="type_classification"
            label="Incident Classification"
          />
        )}
        <MyInput
          isViewMode={isViewMode}
          placeholder="Enter supervisor name"
          name="supervisor_name"
          label="Name of on-duty supervisor at time of incident?"
        />
        <MyInput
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
          isViewMode={isViewMode}
          name="witness"
          label="Was incident witnessed?"
        />
        {witness && (
          <MyInput
            inputType="text"
            isRequired
            placeholder="Enter witness name"
            name="witness_name"
            label="Witness name"
            isViewMode={isViewMode}
          />
        )}
        <MyInput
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
          isViewMode={isViewMode}
          name="medical_attention_administered"
          label="Was medical attention administered?"
        />
        {medical_attention_administered && (
          <>
            <MyInput
              inputType="select"
              isRequired
              options={MedicalAttentions.map((e) => ({
                label: e,
                value: e,
              }))}
              isViewMode={isViewMode}
              placeholder="Select medical attention"
              name="medical_attention_types_provided"
              label="What kind of medical attention was administered?"
            />
            <MyInput
              isViewMode={isViewMode}
              inputType="text-area"
              name="medical_attention_description"
              label="Please detail medical attention"
            />
          </>
        )}

        <div className="flex flex-col gap-2">
          <span className="font-medium">
            SIRS (Serious Incident Response Schema)
          </span>
          <div className="flex flex-col gap-2">
            <MyInput
              isViewMode={isViewMode}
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
              name="sirs_applicable"
              label="Is this a SIRS reportable incident?"
            />
            {sirs_applicable && (
              <>
                <MyInput
                  isViewMode={isViewMode}
                  isRequired
                  inputType="select"
                  options={SIRSCategory?.map((e) => ({
                    label: e,
                    value: e,
                  }))}
                  placeholder="Select SIRS category"
                  name="sirs_category"
                  label="SIRS Category"
                />
                <div className="flex flex-col gap-2">
                  <MyInput
                    isViewMode={isViewMode}
                    inputType="radio"
                    radioOptions={[
                      {
                        label: 'Priority 1',
                        value: SIRSPriority.PRIORITY_1,
                      },
                      {
                        label: 'Priority 2',
                        value: SIRSPriority.PRIORITY_2,
                      },
                    ]}
                    name="sirs_priority_level"
                    label="SIRS Priority"
                  />
                  {sirs_priority_level && (
                    <div className="rounded-md bg-gray-100 p-2 text-xs font-medium">
                      {sirs_priority_level === SIRSPriority.PRIORITY_1
                        ? 'Report within 24 hours incidents causing physical or psychological injury requiring treatment, or posing risk of serious harm.'
                        : 'Report within 30 days less serious incidents but still reportable under SIRS.'}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }
);

// Incident summery section
const IncidentSummerySection = memo(
  ({
    had_pre_incident_condition_change,
    isViewMode,
  }: {
    had_pre_incident_condition_change: boolean;
    isViewMode: boolean;
  }) => {
    return (
      <MyFormWrapper title="Incident Summary">
        <div className="flex flex-col gap-4">
          <MyInput
            inputType="text-area"
            isViewMode={isViewMode}
            name="description"
            label="Describe what happened. Please be detailed but state only facts."
          />
          <MyInput
            inputType="text-area"
            isViewMode={isViewMode}
            name="immediate_action"
            label="What immediate actions were taken following the incident?"
          />
          <MyInput
            options={IncidentEnvironmentOptions}
            inputType="select"
            isViewMode={isViewMode}
            placeholder="Select environment conditions"
            name="environmental_conditions"
            label="What were the environment conditions at the time of the incident?"
          />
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
            isViewMode={isViewMode}
            name="had_pre_incident_condition_change"
            label="Was there any changes in resident's clinical or medical condition prior to the incident?"
          />
          {had_pre_incident_condition_change && (
            <MyInput
              isRequired
              inputType="select"
              isViewMode={isViewMode}
              options={PreIncidentConditionChangeOptions.map((e) => ({
                label: e,
                value: e,
              }))}
              placeholder="Select type of condition changes"
              name="pre_incident_condition_change_details"
              label="What type of condition change?"
            />
          )}
          <MyInput
            isViewMode={isViewMode}
            inputType="upload"
            name="files"
            label="Upload files"
          />
        </div>
      </MyFormWrapper>
    );
  }
);

// Corrective actions section
const CorrectiveActionSection = memo(
  ({
    corrective_actions_required,
    manager_informed,
    isViewMode,
  }: {
    corrective_actions_required: boolean;
    manager_informed: boolean;
    isViewMode: boolean;
  }) => {
    return (
      <MyFormWrapper title="Corrective Actions">
        <div className="flex flex-col gap-4">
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
            name="corrective_actions_required"
            label="Are corrective/further actions required with regard to this incident?"
          />
          {corrective_actions_required && (
            <>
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
                name="corrective_actions_added"
                label="Have all required corrective actions been added to care plan as Actions to this inspection?"
              />
              <MyInput
                isViewMode={isViewMode}
                inputType="text-area"
                name="corrective_actions_description"
                label="What corrective actions have been added or impletemented to the resident's care plan?"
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
                name="manager_informed"
                label="Manager informed immediately?"
              />
              {manager_informed && (
                <>
                  <MyInput
                    isViewMode={isViewMode}
                    inputType="date"
                    name="manager_informed_at"
                    label="Manager informed at"
                  />
                  <MyInput
                    isViewMode={isViewMode}
                    inputType="text"
                    name="manager_name"
                    label="Manager name"
                    placeholder="Enter manager name"
                  />
                </>
              )}
            </>
          )}
        </div>
      </MyFormWrapper>
    );
  }
);

// Contributing factors section
const ContributingFactors = memo(
  ({
    root_cause_identified,
    root_cause_eliminated,
    isViewMode,
  }: {
    root_cause_identified: boolean;
    isViewMode: boolean;
    root_cause_eliminated: boolean;
  }) => {
    return (
      <MyFormWrapper title="Root Cause Analysis / Contributing Factors">
        <div className="flex flex-col gap-4">
          <MyInput
            isViewMode={isViewMode}
            inputType="select"
            options={ContributingFactorsOptions.map((e) => ({
              label: e,
              value: e,
            }))}
            placeholder="Select contributing factors"
            name="contributing_factors"
            label="What were the contributing factors to this incident occuring? (select all that apply?)"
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
            name="root_cause_identified"
            label="Has the root cause been able to be identified?"
          />
          {root_cause_identified && (
            <MyInput
              isViewMode={isViewMode}
              inputType="text-area"
              name="root_cause_description"
              label="What is the root cause of this incident? Please consider and include all contributing factors"
            />
          )}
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
            name="root_cause_eliminated"
            label="Has the root cause of this issue been rectified or eliminated?"
          />
          {root_cause_eliminated && (
            <MyInput
              isViewMode={isViewMode}
              inputType="text-area"
              name="root_cause_elimination_method"
              label="How was the root cause rectified or eliminated?"
            />
          )}
        </div>
      </MyFormWrapper>
    );
  }
);

//  Signoff section
const SignOffSection = memo(
  ({
    follow_up_required,
    isViewMode,
  }: {
    follow_up_required: boolean;
    isViewMode: boolean;
  }) => {
    return (
      <MyFormWrapper title="Sign Off">
        <div className="flex flex-col gap-4">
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
            name="follow_up_required"
            label="Further action/follow-up/investigation required?"
          />
          {follow_up_required && (
            <>
              <MyInput
                isViewMode={isViewMode}
                placeholder="Enter person/people to follow up "
                inputType="text"
                name="follow_up_responsible_person"
                label="Name of person/people to follow up"
              />
            </>
          )}

          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            placeholder="Enter name of investigator"
            name="investigator_name"
            label="Name of Investigator"
          />
        </div>
      </MyFormWrapper>
    );
  }
);
