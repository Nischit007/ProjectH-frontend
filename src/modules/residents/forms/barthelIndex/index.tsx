import { memo, useMemo } from 'react';
import { Formik, Form } from 'formik';

import { FormSubmitButton, InputFieldWrapper, MyInput } from '@/components';
import type { BarthelIndex } from '@/interfaces';

import { BarthelIndexFormik, adlQuestions } from './helpers';

export default function BarthelIndex() {
  const onSubmit = () => {};
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={BarthelIndexFormik.initialValues({})}
      validationSchema={BarthelIndexFormik.validationSchema}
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

const AdlSections = memo(({ values }: { values: Partial<BarthelIndex> }) => {
  const TotalScore = useMemo(() => {
    return Object.values({ ...values }).reduce((pre: number, curr) => {
      if (typeof curr == 'number') {
        pre = pre + curr;
      }
      return pre;
    }, 0);
  }, [values]);

  return (
    <div className="flex flex-col gap-4">
      {adlQuestions?.map((values, key) => {
        return (
          <InputFieldWrapper key={key}>
            <MyInput
              isRequired
              inputType="select"
              name={values?.name}
              label={values?.label}
              options={values?.options?.map((e) => ({
                label: `${e?.value} = ${e?.label}`,
                value: e?.value,
              }))}
            />
          </InputFieldWrapper>
        );
      })}
      <div className="flex items-center justify-between rounded-md bg-green-100 p-4">
        <span>Total Score (0–100): </span>
        <b>{TotalScore}</b>
      </div>
    </div>
  );
});
