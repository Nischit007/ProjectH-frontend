import { memo, useMemo } from 'react';
import { useFormikContext } from 'formik';

import { InputFieldWrapper, MyFormWrapper, MyInput } from '@/components';
import type { DeMortonMobility, Form } from '@/interfaces';

import {
  DeMortonMobilityFormik,
  convertDEMMIScore,
  mobilityAssessmentFields,
} from './helpers';

export default function DeMortonMobilityIndex({
  isViewMode,
}: {
  isViewMode: boolean;
}) {
  const { values } = useFormikContext<Form<DeMortonMobility>>();
  return (
    <div className="flex flex-col gap-4">
      <div>
        <MyInput
          isRequired
          isViewMode={isViewMode}
          name="date"
          inputType="date"
          label="Date of activity"
        />
      </div>
      <AdlSections isViewMode={isViewMode} values={values?.data} />
    </div>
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
                            name={'data.gait_aid_used'}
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

export { DeMortonMobilityFormik };
