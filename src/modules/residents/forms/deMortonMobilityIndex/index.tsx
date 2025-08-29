import { memo, useMemo } from 'react';
import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyFormWrapper,
  MyInput,
  ResidentDetails,
} from '@/components';
import type { DeMortonMobility } from '@/interfaces';

import {
  DeMortonMobilityFormik,
  convertDEMMIScore,
  mobilityAssessmentFields,
} from './helpers';
import { residents } from '@/utils/mock/residentData';

export default function DeMortonMobilityIndex({
  view,
}: {
  view?: {
    id: string;
  };
}) {
  const isViewMode = !!view?.id;
  const dummyData: DeMortonMobility = {
    date: new Date(),
    bridge: 1,
    roll_onto_side: 1,
    lying_to_sitting: 1,
    sit_unsupported_in_chair: 0,
    sit_to_stand_from_chair: 1,
    sit_to_stand_without_arms: 0,
    stand_unsupported: 0,
    stand_feet_together: 1,
    stand_on_toes: 0,
    tandem_stand_eyes_closed: 0,
    gait_aid_used: 'stick',
    walking_distance: 1,
    walking_independence: 0,
    pick_up_pen: 1,
    walks_backwards: 1,
    jump: 0,
  };
  const onSubmit = () => {};
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={DeMortonMobilityFormik.initialValues(
        isViewMode ? dummyData : {}
      )}
      validationSchema={DeMortonMobilityFormik.validationSchema}
    >
      {({ values }) => (
        <Form className="flex flex-col gap-4">
          <ResidentDetails resident={residents[0]} />
          <div>
            <MyInput
              isRequired
              isViewMode={isViewMode}
              name="date"
              inputType="date"
              label="Date of activity"
            />
          </div>
          <AdlSections isViewMode={isViewMode} values={values} />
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

const AdlSections = memo(
  ({
    values,
    isViewMode,
  }: {
    values: Partial<DeMortonMobility>;
    isViewMode: boolean;
  }) => {
    const RawScore = useMemo(() => {
      return Object.values({ ...values }).reduce((pre: number, curr) => {
        if (typeof curr == 'number') {
          pre = pre + curr;
        }
        return pre;
      }, 0);
    }, [values]);

    const DEMMIScore = convertDEMMIScore(RawScore);

    const MobilityLabel = (() => {
      if (DEMMIScore <= 36) {
        return 'Low Mobility (likely dependent)';
      } else if (DEMMIScore >= 37 && DEMMIScore <= 68) {
        return 'Moderate Mobility (variable funcation)';
      } else if (DEMMIScore >= 69 && DEMMIScore <= 100) {
        return 'High Mobility (likely independent)';
      } else {
        return 'Unlabelled';
      }
    })();
    let currentCount = 0; // track the index of form
    return (
      <div className="flex flex-col gap-4">
        {Object.entries(mobilityAssessmentFields)?.map(([key, fields]) => {
          return (
            <MyFormWrapper key={key} title={key}>
              <div className="flex flex-col gap-4">
                {fields?.map((e, index) => {
                  currentCount++;
                  if (currentCount == 11) {
                    return (
                      <InputFieldWrapper key={index}>
                        <div className="flex flex-col gap-2">
                          <span>
                            {currentCount}. {e?.label} - {e?.description}
                          </span>
                          <MyInput
                            isViewMode={isViewMode}
                            name={'gait_aid_used'}
                            label={`Gait Aid Used:`}
                            inputType="select"
                            isCreatable
                            options={[
                              {
                                label: 'Nil',
                                value: 'nil',
                              },
                              {
                                label: 'Frame',
                                value: 'frame',
                              },
                              {
                                label: 'Stick',
                                value: 'stick',
                              },
                            ]}
                          />
                          <MyInput
                            isViewMode={isViewMode}
                            name={e?.name}
                            label={`Distance Walked:`}
                            inputType="select"
                            options={e?.options?.map((e) => ({
                              label: `(${e?.value} point) - ${e?.label}`,
                              value: e?.value,
                            }))}
                          />
                        </div>
                      </InputFieldWrapper>
                    );
                  }
                  return (
                    <InputFieldWrapper key={index}>
                      <MyInput
                        isViewMode={isViewMode}
                        name={e?.name}
                        label={`${currentCount}. ${e?.label} - ${e?.description}`}
                        inputType="select"
                        options={e?.options?.map((e) => ({
                          label: `(${e?.value} point) - ${e?.label}`,
                          value: e?.value,
                        }))}
                      />
                    </InputFieldWrapper>
                  );
                })}
              </div>
            </MyFormWrapper>
          );
        })}
        <div className="flex flex-col gap-1 rounded-md bg-green-100 p-4">
          <div className="flex items-center gap-2">
            <span>Raw Score: </span>
            <b> {RawScore}</b>
          </div>
          <div className="flex items-center gap-2">
            <span>Converted DEMMI Score (0-100): </span>
            <b>
              {' '}
              {DEMMIScore} - {MobilityLabel}
            </b>
          </div>
          <div>
            <span className="font-bold">Mobility Status Interpretation</span>
            <div className="flex items-center gap-4 text-sm">
              <span>
                <span className="font-medium">Low Mobility:</span> 0-36
              </span>
              <span>
                <span className="font-medium">Moderate Mobility:</span> 37-68
              </span>
              <span>
                <span className="font-medium">High Mobility:</span> 69-100
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
