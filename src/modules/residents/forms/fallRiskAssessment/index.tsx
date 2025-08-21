import { memo, useMemo } from 'react';
import { Formik, Form, FieldArray } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyButton,
  MyFormWrapper,
  MyInput,
  MyTable,
} from '@/components';

import { FallRiskFormik, RiskFactorFields, fallRiskFields } from './helpers';
import { AppIcon, type FallRisk, type ITableColumns } from '@/interfaces';

export default function FallRisk() {
  const onSubmit = () => {};
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={FallRiskFormik.initialValues({})}
      validationSchema={FallRiskFormik.validationSchema}
    >
      {({ values }) => (
        <Form className="flex flex-col gap-4">
          <div>
            <MyInput
              isRequired
              name="date"
              inputType="date"
              label="Date of activity"
            />
          </div>
          <FallRiskSection
            recent_falls={values?.recent_falls}
            medications={values?.medications}
            psychological={values?.psychological}
            cognitive_status={values?.cognitive_status}
          />
          <RiskFactorCheckListSection />
          <FallHistorySection fall_history={values?.fall_history} />
          <ActionPlanSection />
          <FormSubmitButton discardButton={{ hide: true }} />
        </Form>
      )}
    </Formik>
  );
}

// Fall Risk Section
const FallRiskSection = memo(
  ({
    recent_falls,
    cognitive_status,
    medications,
    psychological,
  }: {
    recent_falls?: number;
    medications?: number;
    psychological?: number;
    cognitive_status?: number;
  }) => {
    const TotalScore = useMemo(() => {
      return [
        recent_falls,
        cognitive_status,
        medications,
        psychological,
      ].reduce((pre: number, curr) => {
        if (typeof curr == 'number') {
          pre = pre + curr;
        }
        return pre;
      }, 0);
    }, [recent_falls, cognitive_status, medications, psychological]);
    const RiskLabel = (() => {
      if (TotalScore <= 5) {
        return 'Low Risk';
      } else if (TotalScore >= 12 && TotalScore <= 15) {
        return 'Medium Risk';
      } else {
        return 'High Risk';
      }
    })();
    return (
      <MyFormWrapper title="Fall Risk Status">
        <div className="flex flex-col gap-4">
          {fallRiskFields?.map((values, key) => {
            return (
              <InputFieldWrapper key={key}>
                <MyInput
                  isRequired
                  inputType="select"
                  name={values?.key}
                  label={values?.label}
                  options={values?.options?.map((e) => ({
                    label: e?.label,
                    value: e?.value,
                  }))}
                />
              </InputFieldWrapper>
            );
          })}
          <div className="flex flex-col gap-1 rounded-md bg-green-100 p-4">
            <div className="flex items-center justify-between gap-2">
              <span>Total Score: </span>
              <b>
                {' '}
                {TotalScore} ({RiskLabel})
              </b>
            </div>
          </div>
        </div>
      </MyFormWrapper>
    );
  }
);

// Risk Factor Checklist section
const RiskFactorCheckListSection = memo(() => {
  return (
    <MyFormWrapper title="Risk Factor Checklist">
      <div className="flex flex-col gap-4">
        {RiskFactorFields?.map((values, key) => {
          return (
            <InputFieldWrapper key={key}>
              <MyInput
                isRequired
                inputType="radio"
                name={values?.key}
                label={values?.label}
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
            </InputFieldWrapper>
          );
        })}
        <InputFieldWrapper>
          <MyInput inputType="text-area" name={'other'} label={'Other'} />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});

// FallHistory section
const FallHistorySection = memo(
  ({ fall_history }: { fall_history: FallRisk['fall_history'] }) => {
    return (
      <MyFormWrapper title="History of Falls">
        <div className="flex flex-col gap-4 rounded-md bg-white p-2">
          <FieldArray name="fall_history">
            {({ insert, remove, push }) => {
              const TableCoumns: ITableColumns<any>[] = [
                {
                  title: 'Last Fall',
                  render: (value, record, key) => {
                    return (
                      <MyInput
                        inputType="date"
                        name={`fall_history.${key}.last_fall`}
                      />
                    );
                  },
                },
                {
                  title: 'Fall type',
                  render: (value, record, key) => {
                    return (
                      <MyInput
                        inputType="select"
                        options={[
                          {
                            label: 'Witnessed',
                            value: 'witnessed',
                          },
                          {
                            label: 'Unwitnessed',
                            value: 'unwitnessed',
                          },
                          {
                            label: 'Slip',
                            value: 'slip',
                          },
                          {
                            label: 'Near Miss',
                            value: 'near_miss',
                          },
                        ]}
                        name={`fall_history.${key}.fall_type`}
                      />
                    );
                  },
                },
                {
                  title: 'How?',
                  render: (value, record, key) => {
                    return (
                      <MyInput
                        inputType="select"
                        options={[
                          {
                            label: 'Lost balance',
                            value: 'lost_balance',
                          },
                          {
                            label: 'Collapse',
                            value: 'collapse',
                          },
                          {
                            label: "Leg's gave way",
                            value: 'leg_gave_way',
                          },
                          {
                            label: 'Dizziness',
                            value: 'dizziness',
                          },
                        ]}
                        name={`fall_history.${key}.how`}
                      />
                    );
                  },
                },
                {
                  title: 'Where?',
                  render: (value, record, key) => {
                    return <MyInput name={`fall_history.${key}.where`} />;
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
                            insert(key + 1, FallRiskFormik.fallHistoryValues())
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
                  <MyTable columns={TableCoumns} data={fall_history || []} />
                  {!fall_history?.length && (
                    <MyButton
                      size="middle"
                      onClick={() => push(FallRiskFormik.fallHistoryValues())}
                      name="Fall history"
                      iconType={AppIcon.ADD}
                      variant="outlined"
                    />
                  )}
                </div>
              );
            }}
          </FieldArray>
        </div>
      </MyFormWrapper>
    );
  }
);

// Action Plan
const ActionPlanSection = memo(() => {
  const strategyOptions = [
    'Use of 4-Wheel Walker (4WW) at all times',
    'Supervised mobility during transfers',
    'Non-slip footwear',
    'Bed and chair at appropriate height',
    'Call bell within reach',
    'Regular toileting schedule',
    'Clear and clutter-free pathways',
    'Sensor mats in place',
    'Night light for visibility',
    'Physiotherapy input for strength and balance',
    'Fall risk signage displayed',
    'Medication review to reduce fall risk',
  ];
  return (
    <MyFormWrapper title="Action Plan">
      <InputFieldWrapper>
        <MyInput
          name="strategies"
          isCreatable
          inputType="select"
          label="Strategies"
          options={strategyOptions?.map((e) => ({
            label: e,
            value: e,
          }))}
        />
      </InputFieldWrapper>
    </MyFormWrapper>
  );
});
