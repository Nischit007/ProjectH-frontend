import { memo, useMemo } from 'react';
import { Formik, Form } from 'formik';

import { FormSubmitButton, InputFieldWrapper, MyInput } from '@/components';
import type { BradenScale } from '@/interfaces';

import { BradenScaleFormik, bradenScaleFields } from './helpers';

export default function BradenScale() {
  const onSubmit = () => {};
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={BradenScaleFormik.initialValues({})}
      validationSchema={BradenScaleFormik.validationSchema}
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
          <AdlSections values={values} />
          <FormSubmitButton discardButton={{ hide: true }} />
        </Form>
      )}
    </Formik>
  );
}

const AdlSections = memo(({ values }: { values: Partial<BradenScale> }) => {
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
      </div>
    </div>
  );
});
