import { memo, useMemo } from 'react';
import { Formik, Form, FieldArray } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyButton,
  MyFormWrapper,
  MyInput,
  MyTable,
  ResidentDetails,
} from '@/components';

import { AppIcon, type FallRisk, type ITableColumns } from '@/interfaces';

import { FallRiskFormik, RiskFactorFields, fallRiskFields } from './helpers';
import { residents } from '@/utils/mock/residentData';

export default function FallRisk({
  view,
}: {
  view?: {
    id: string;
  };
}) {
  const isViewMode = !!view?.id;
  const dummyData: FallRisk = {
    date: new Date('2025-08-28T10:00:00Z'),
    recent_falls: 2,
    medications: 2,
    psychological: 1,
    cognitive_status: 3,
    vision: true,
    transfers: false,
    mobility: true,
    behaviours: false,
    activities_of_daily_living: true,
    environment: true,
    nutrition: false,
    continence: false,
    other: 'History of stroke',
    fall_history: [
      {
        last_fall: new Date('2025-08-20T10:00:00Z'),
        fall_type: 'slip',
        how: 'slipped on wet floor',
        where: 'kitchen',
      },
    ],
    strategies: [
      'Use of 4-Wheel Walker (4WW) at all times',
      'regular mobility exercises',
      'review medications',
      'remove trip hazards',
    ],
  };
  const onSubmit = () => {};
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={FallRiskFormik.initialValues(isViewMode ? dummyData : {})}
      validationSchema={FallRiskFormik.validationSchema}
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
          <FallRiskSection
            isViewMode={isViewMode}
            recent_falls={values?.recent_falls}
            medications={values?.medications}
            psychological={values?.psychological}
            cognitive_status={values?.cognitive_status}
          />
          <RiskFactorCheckListSection isViewMode={isViewMode} />
          <FallHistorySection
            isViewMode={isViewMode}
            fall_history={values?.fall_history}
          />
          <ActionPlanSection isViewMode={isViewMode} />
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

// Fall Risk Section
const FallRiskSection = memo(
  ({
    recent_falls,
    cognitive_status,
    medications,
    psychological,
    isViewMode,
  }: {
    recent_falls?: number;
    medications?: number;
    psychological?: number;
    cognitive_status?: number;
    isViewMode: boolean;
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
                  isViewMode={isViewMode}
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
            <div className="flex items-center gap-4 text-sm">
              <span>
                <span className="font-medium">Low Risk:</span> 5-11
              </span>
              <span>
                <span className="font-medium">Medium Risk:</span> 12-15
              </span>
              <span>
                <span className="font-medium">High Risk:</span> 16-20
              </span>
            </div>
          </div>
        </div>
      </MyFormWrapper>
    );
  }
);

// Risk Factor Checklist section
const RiskFactorCheckListSection = memo(
  ({ isViewMode }: { isViewMode: boolean }) => {
    return (
      <MyFormWrapper title="Risk Factor Checklist">
        <div className="flex flex-col gap-4">
          {RiskFactorFields?.map((values, key) => {
            return (
              <InputFieldWrapper key={key}>
                <MyInput
                  isViewMode={isViewMode}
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
            <MyInput
              inputType="text-area"
              isViewMode={isViewMode}
              name={'other'}
              label={'Other'}
            />
          </InputFieldWrapper>
        </div>
      </MyFormWrapper>
    );
  }
);

// FallHistory section
const FallHistorySection = memo(
  ({
    fall_history,
    isViewMode,
  }: {
    fall_history: FallRisk['fall_history'];
    isViewMode: boolean;
  }) => {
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
                        isViewMode={isViewMode}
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
                        isViewMode={isViewMode}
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
                        isViewMode={isViewMode}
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
                    return (
                      <MyInput
                        isViewMode={isViewMode}
                        name={`fall_history.${key}.where`}
                      />
                    );
                  },
                },

                !isViewMode
                  ? {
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
                                  FallRiskFormik.fallHistoryValues()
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
                    }
                  : {},
              ];
              return (
                <div>
                  <MyTable columns={TableCoumns} data={fall_history || []} />
                  {!fall_history?.length && !isViewMode && (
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
const ActionPlanSection = memo(({ isViewMode }: { isViewMode: boolean }) => {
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
          isViewMode={isViewMode}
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
