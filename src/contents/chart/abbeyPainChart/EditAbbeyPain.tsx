import { memo, useEffect, useMemo, useState } from 'react';
import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyButton,
  MyInput,
  MyModal,
} from '@/components';
import {
  AppIcon,
  AsyncState,
  Chart,
  TypeOfPain,
  type IAbbey,
  type ChartGeneric,
  type ListQuery,
} from '@/interfaces';

import { useChartApi } from '@/apiHooks';

import { AbbeyPainFields, AbbeyPainFormik } from './helpers';

export default function EditAbbeyPain({
  query,
  edit_id,
  onClose,
  skipListApi,
}: {
  query: ListQuery;
  edit_id?: string;
  onClose?: () => void;
  skipListApi?: boolean;
}) {
  const [open, setOpen] = useState(edit_id || skipListApi ? true : false);
  const isEdit = !!edit_id;
  const {
    details,
    detailsState,
    editHandler,
    getDetailsHander,
    getListHander,
  } = useChartApi();
  const onSubmit = async (values: any) => {
    await editHandler(
      Chart.ABBEY,
      {
        resident_id: query?.resident_id,
        chart_type: Chart.ABBEY,
        ...values,
      },
      {
        async onSuccess() {
          if (!skipListApi) {
            await getListHander(Chart.ABBEY, query);
          }
          onCloseHandler();
        },
      }
    );
  };

  useEffect(() => {
    if (!edit_id) return;
    getDetailsHander(Chart.ABBEY, edit_id);
  }, [edit_id]);

  const onCloseHandler = () => {
    setOpen(false);
    typeof onClose == 'function' && onClose();
  };

  return (
    <>
      {!(edit_id || skipListApi) && (
        <MyButton
          iconType={AppIcon.ADD}
          size="middle"
          color="primary"
          onClick={() => setOpen(true)}
          name="New Record"
        />
      )}
      {open && (
        <MyModal
          className="bg-gray-50"
          onCancel={onCloseHandler}
          title={`${isEdit ? 'Edit' : 'Add'} Abbey Pain Record`}
        >
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={AbbeyPainFormik.initialValues(
              isEdit && details ? (details as ChartGeneric<IAbbey>) : {}
            )}
            validationSchema={AbbeyPainFormik.validationSchema}
          >
            {edit_id && detailsState === AsyncState.LOADING ? (
              <span className="text-center text-sm text-gray-500">
                Loading...
              </span>
            ) : (
              ({ values }) => (
                <Form className="flex flex-col gap-4">
                  <div className="bg-gray-100 p-2">
                    <p className="text-text-secondary text-xs">
                      For measurement of pain in people with dementia or who
                      cannot verbalise. How to use scale: While observing the
                      resident, score questions 1 to 6
                    </p>
                  </div>

                  <AbbeyPain
                    vocalisation={values?.data?.vocalisation}
                    facial_expression={values?.data?.facial_expression}
                    body_language_change={values?.data?.body_language_change}
                    behavioural_change={values?.data?.behavioural_change}
                    physiological_change={values?.data?.physiological_change}
                    physical_change={values?.data?.physical_change}
                  />
                  <FormSubmitButton
                    submitButton={{
                      label: 'Submit',
                    }}
                    discardButton={{ hide: true }}
                  />
                </Form>
              )
            )}
          </Formik>
        </MyModal>
      )}
    </>
  );
}

const AbbeyPain = memo(
  ({
    vocalisation,
    facial_expression,
    body_language_change,
    behavioural_change,
    physiological_change,
    physical_change,
  }: {
    vocalisation?: IAbbey['vocalisation'];
    facial_expression?: IAbbey['facial_expression'];
    body_language_change?: IAbbey['body_language_change'];
    behavioural_change?: IAbbey['behavioural_change'];
    physiological_change?: IAbbey['physiological_change'];
    physical_change?: IAbbey['physical_change'];
  }) => {
    const TotalScore = useMemo(() => {
      return [
        vocalisation,
        facial_expression,
        body_language_change,
        behavioural_change,
        physiological_change,
        physical_change,
      ].reduce((pre: number, curr) => {
        if (typeof curr == 'number') {
          pre = pre + curr;
        }
        return pre;
      }, 0);
    }, [
      vocalisation,
      facial_expression,
      body_language_change,
      behavioural_change,
      physiological_change,
      physical_change,
    ]);

    const decodeLabel = (() => {
      if (TotalScore <= 2) {
        return 'No Pain';
      } else if (TotalScore >= 3 && TotalScore <= 7) {
        return 'Mild';
      } else if (TotalScore >= 8 && TotalScore <= 13) {
        return 'Moderate';
      } else {
        ('Severe');
      }
    })();

    return (
      <div className="flex flex-col gap-4">
        <MyInput
          inputType="date"
          name="date"
          label="Date and Time"
          showTime
          isRequired
          placeholder="Select date"
        />

        {AbbeyPainFields?.map((values, key) => {
          return (
            <InputFieldWrapper key={key}>
              <MyInput
                isRequired
                inputType="select"
                name={values?.name}
                label={`${String.fromCharCode(65 + key)}. ${values?.label}`}
                options={values?.options?.map((e) => ({
                  label: `${e?.label} (${e?.value} points)`,
                  value: e?.value,
                }))}
              />
            </InputFieldWrapper>
          );
        })}
        <div className="flex items-center justify-between rounded-md bg-green-100 p-4">
          <span>Total Score (0-18): </span>
          <b>
            {TotalScore} ({decodeLabel})
          </b>
        </div>
        <InputFieldWrapper>
          <MyInput
            inputType="select"
            isRequired
            options={[
              {
                label: 'Chronic',
                value: TypeOfPain.CHRONIC,
              },
              {
                label: 'Acute',
                value: TypeOfPain.ACUTE,
              },
              {
                label: 'Acute on Chronic',
                value: TypeOfPain.ACUTE_ON_CHRONIC,
              },
            ]}
            placeholder="Select"
            label="Type of Pain"
            name="data.type_of_pain"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            inputType="select"
            isCreatable
            options={[
              'Analgesia administered',
              'Heat pack applied',
              'Repositioned for comfort',
              'GP notified',
              'Family informed',
              'Non-pharmacological intervention',
              'Pain management plan reviewed',
              'Monitor and reassess',
            ]?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="Action Taken"
            name="data.action_taken"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            inputType="text-area"
            name="data.notes"
            label="Additional Notes"
            placeholder="Additional Notes"
          />
        </InputFieldWrapper>
      </div>
    );
  }
);
