import { memo, useMemo } from 'react';
import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyFormWrapper,
  MyInput,
} from '@/components';
import type { DeMortonMobility } from '@/interfaces';

import {
  DeMortonMobilityFormik,
  convertDEMMIScore,
  mobilityAssessmentFields,
} from './helpers';

export default function DeMortonMobilityIndex() {
  const onSubmit = () => {};
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={DeMortonMobilityFormik.initialValues({})}
      validationSchema={DeMortonMobilityFormik.validationSchema}
    >
      {({ values }) => (
        <Form className="flex flex-col gap-4">
          <AdlSections values={values} />
          <FormSubmitButton discardButton={{ hide: true }} />
        </Form>
      )}
    </Formik>
  );
}

const AdlSections = memo(
  ({ values }: { values: Partial<DeMortonMobility> }) => {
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
              {DEMMIScore} ({MobilityLabel})
            </b>
          </div>
        </div>
      </div>
    );
  }
);
