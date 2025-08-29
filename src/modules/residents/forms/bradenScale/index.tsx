import { memo, useMemo } from 'react';
import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyInput,
  ResidentDetails,
} from '@/components';
import type { BradenScale } from '@/interfaces';

import { BradenScaleFormik, bradenScaleFields } from './helpers';
import { residents } from '@/utils/mock/residentData';

export default function BradenScale({
  view,
}: {
  view?: {
    id: string;
  };
}) {
  const isViewMode = !!view?.id;
  const dummyData: BradenScale = {
    date: new Date('2025-08-28T10:00:00Z'),
    sensor_perception: 3,
    moisture: 2,
    activity: 3,
    mobility: 4,
    nutrition: 2,
    friction_and_shear: 3,
  };
  const onSubmit = () => {};
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={BradenScaleFormik.initialValues(
        isViewMode ? dummyData : {}
      )}
      validationSchema={BradenScaleFormik.validationSchema}
    >
      {({ values }) => (
        <Form className="flex flex-col gap-4">
          <ResidentDetails resident={residents[0]} />
          <MyInput
            isViewMode={isViewMode}
            isRequired
            name="date"
            inputType="date"
            label="Date of activity"
          />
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
    values: Partial<BradenScale>;
    isViewMode: boolean;
  }) => {
    const TotalScore = useMemo(() => {
      return Object.values({ ...values }).reduce((pre: number, curr) => {
        if (typeof curr == 'number') {
          pre = pre + curr;
        }
        return pre;
      }, 0);
    }, [values]);
    const RiskLabel = (() => {
      if (TotalScore <= 9) {
        return 'Severe Risk';
      } else if (TotalScore >= 10 && TotalScore <= 12) {
        return 'High Risk';
      } else if (TotalScore >= 13 && TotalScore <= 14) {
        return 'Moderate Risk';
      } else if (TotalScore >= 15) {
        return 'Mild Risk';
      } else {
        return 'Unlabelled';
      }
    })();
    return (
      <div className="flex flex-col gap-4">
        {bradenScaleFields?.map((values, key) => {
          return (
            <InputFieldWrapper key={key}>
              <MyInput
                isViewMode={isViewMode}
                isRequired
                inputType="select"
                name={values?.key}
                label={values?.label}
                options={values?.options?.map((e) => ({
                  label: `(${e?.value} point) ${e?.label}`,
                  value: e?.value,
                }))}
              />
            </InputFieldWrapper>
          );
        })}
        <div className="flex flex-col gap-1 rounded-md bg-green-100 p-4">
          <div className="flex items-center gap-2">
            <span>Total Score: </span>
            <b> {TotalScore}</b>
          </div>
          <p>
            Based on the Braden Scale score, the resident has been identified to
            be at <b>{RiskLabel}</b> of developing pressure injuries. Please
            follow facility protocols for prevention, monitoring, and ongoing
            management in accordance with the identified risk level.
          </p>

          <div className="flex items-center gap-4 text-sm">
            <span>
              <span className="font-medium">Mild Risk:</span> 15-18
            </span>
            <span>
              <span className="font-medium">Moderate Risk:</span> 13-14
            </span>
            <span>
              <span className="font-medium">High Risk:</span> 10-12
            </span>
            <span>
              <span className="font-medium">Severe Risk:</span> 0-9
            </span>
          </div>
        </div>
      </div>
    );
  }
);
