import { memo, useMemo } from 'react';
import { useFormikContext } from 'formik';

import { InputFieldWrapper, MyInput } from '@/components';
import type { BarthelIndex, Form } from '@/interfaces';

import { BarthelIndexFormik, adlQuestions } from './helpers';

export default function BarthelIndexForm({
  isViewMode,
}: {
  isViewMode: boolean;
}) {
  const { values } = useFormikContext<Form<BarthelIndex>>();
  return (
    <div className="flex flex-col gap-3">
      <MyInput
        isViewMode={isViewMode}
        isRequired
        name="date"
        inputType="date"
        label="Date of activity"
      />
      <AdlSections isViewMode={isViewMode} values={values?.data} />
    </div>
  );
}

const AdlSections = memo(
  ({
    values,
    isViewMode,
  }: {
    values: Partial<BarthelIndex>;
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

    return (
      <div className="flex flex-col gap-4">
        {adlQuestions?.map((values, key) => {
          return (
            <InputFieldWrapper key={key}>
              <MyInput
                isRequired
                isViewMode={isViewMode}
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
  }
);

export { BarthelIndexFormik };
