import { memo, useMemo, useState } from 'react';
import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyButton,
  MyFormWrapper,
  MyInput,
  MyModal,
} from '@/components';
import {
  AppIcon,
  Behavior,
  DeliriumIndicators,
  Strength,
  EyeReaction,
  EyeSize,
  Speech,
  type NeurologicalChart,
} from '@/interfaces';
import { NeurologicalFields, NeurologicalFormik } from './helpers';

export default function EditNeurological() {
  const [open, setOpen] = useState(false);
  const onSubmit = () => {};
  return (
    <>
      <MyButton
        iconType={AppIcon.ADD}
        size="middle"
        color="primary"
        onClick={() => setOpen(true)}
        name="New Record"
      />
      {open && (
        <MyModal
          className="bg-gray-50"
          onCancel={() => setOpen(false)}
          title="Add Neurological Observation Record"
        >
          <Formik
            onSubmit={onSubmit}
            initialValues={NeurologicalFormik.initialValues({})}
            validationSchema={NeurologicalFormik.validationSchema}
          >
            {({ values }) => (
              <Form className="flex flex-col gap-4">
                <Neurological
                  eye_opening={values?.eye_opening}
                  verbal_response={values?.verbal_response}
                  motor_response={values?.motor_response}
                />
                <FormSubmitButton discardButton={{ hide: true }} />
              </Form>
            )}
          </Formik>
        </MyModal>
      )}
    </>
  );
}

const Neurological = memo(
  ({
    eye_opening,
    verbal_response,
    motor_response,
  }: {
    eye_opening?: NeurologicalChart['eye_opening'];
    verbal_response?: NeurologicalChart['verbal_response'];
    motor_response?: NeurologicalChart['motor_response'];
  }) => {
    const TotalScore = useMemo(() => {
      return [eye_opening, verbal_response, motor_response].reduce(
        (pre: number, curr) => {
          if (typeof curr == 'number') {
            pre = pre + curr;
          }
          return pre;
        },
        0
      );
    }, [eye_opening, verbal_response, motor_response]);

    return (
      <div className="flex flex-col gap-4">
        <MyInput
          inputType="date"
          name="date"
          showTime
          label="Date and time of assessment"
          placeholder="Select date"
        />
        <MyFormWrapper title="Glasgow Coma Scale (GCS)">
          <div className="flex flex-col gap-4">
            {NeurologicalFields?.map((values, key) => {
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
              <span>Total GCS Score(E+V+M) </span>
              <b>{TotalScore}</b>
            </div>
          </div>
        </MyFormWrapper>

        <MyFormWrapper title="Pupil Assessment">
          <div className="flex flex-col gap-4">
            <InputFieldWrapper>
              <div className="grid grid-cols-2 gap-4">
                <MyInput
                  inputType="select"
                  isRequired
                  options={[
                    {
                      label: '1mm',
                      value: EyeSize.ONE,
                    },
                    {
                      label: '2mm',
                      value: EyeSize.TWO,
                    },
                    {
                      label: '3mm',
                      value: EyeSize.THREE,
                    },
                    {
                      label: '4mm',
                      value: EyeSize.FOUR,
                    },
                    {
                      label: '5mm',
                      value: EyeSize.FIVE,
                    },
                    {
                      label: '6mm',
                      value: EyeSize.SIX,
                    },
                    {
                      label: '7mm',
                      value: EyeSize.SEVEN,
                    },
                  ]}
                  placeholder="Select"
                  label="Right Eye Size"
                  name="right_eye_size"
                />
                <MyInput
                  inputType="select"
                  isRequired
                  options={[
                    {
                      label: '1mm',
                      value: EyeSize.ONE,
                    },
                    {
                      label: '2mm',
                      value: EyeSize.TWO,
                    },
                    {
                      label: '3mm',
                      value: EyeSize.THREE,
                    },
                    {
                      label: '4mm',
                      value: EyeSize.FOUR,
                    },
                    {
                      label: '5mm',
                      value: EyeSize.FIVE,
                    },
                    {
                      label: '6mm',
                      value: EyeSize.SIX,
                    },
                    {
                      label: '7mm',
                      value: EyeSize.SEVEN,
                    },
                  ]}
                  placeholder="Select"
                  label="Left Eye Size"
                  name="left_eye_size"
                />
              </div>
            </InputFieldWrapper>

            <InputFieldWrapper>
              <div className="grid grid-cols-2 gap-4">
                <MyInput
                  inputType="select"
                  isRequired
                  options={[
                    {
                      label: 'Normal',
                      value: EyeReaction.NORMAL,
                    },
                    {
                      label: 'Slow',
                      value: EyeReaction.SLOW,
                    },
                    {
                      label: 'No',
                      value: EyeReaction.NO,
                    },
                  ]}
                  placeholder="Select"
                  label="Right Eye Reaction to light"
                  name="right_eye_reaction"
                />
                <MyInput
                  inputType="select"
                  isRequired
                  options={[
                    {
                      label: 'Normal',
                      value: EyeReaction.NORMAL,
                    },
                    {
                      label: 'Slow',
                      value: EyeReaction.SLOW,
                    },
                    {
                      label: 'No',
                      value: EyeReaction.NO,
                    },
                  ]}
                  placeholder="Select"
                  label="Left Eye Reaction to light"
                  name="left_eye_reaction"
                />
              </div>
            </InputFieldWrapper>
          </div>
        </MyFormWrapper>

        <MyFormWrapper
          title="Limb Strength Assessment
"
        >
          <div className="flex flex-col gap-4">
            <InputFieldWrapper>
              <div className="grid grid-cols-2 gap-4">
                <MyInput
                  inputType="select"
                  isRequired
                  options={[
                    {
                      label: 'Normal',
                      value: Strength.NORMAL,
                    },
                    {
                      label: 'Baseline',
                      value: Strength.BASELINE,
                    },
                    {
                      label: 'Weak',
                      value: Strength.WEAK,
                    },
                    {
                      label: 'No',
                      value: Strength.NO,
                    },
                  ]}
                  placeholder="Select"
                  label="Right Arm"
                  name="right_arm"
                />

                <MyInput
                  inputType="select"
                  isRequired
                  options={[
                    {
                      label: 'Normal',
                      value: Strength.NORMAL,
                    },
                    {
                      label: 'Baseline',
                      value: Strength.BASELINE,
                    },
                    {
                      label: 'Weak',
                      value: Strength.WEAK,
                    },
                    {
                      label: 'No',
                      value: Strength.NO,
                    },
                  ]}
                  placeholder="Select"
                  label="Left Arm"
                  name="left_arm"
                />

                <MyInput
                  inputType="select"
                  isRequired
                  options={[
                    {
                      label: 'Normal',
                      value: Strength.NORMAL,
                    },
                    {
                      label: 'Baseline',
                      value: Strength.BASELINE,
                    },
                    {
                      label: 'Weak',
                      value: Strength.WEAK,
                    },
                    {
                      label: 'No',
                      value: Strength.NO,
                    },
                  ]}
                  placeholder="Select"
                  label="Right Leg"
                  name="right_leg"
                />

                <MyInput
                  inputType="select"
                  isRequired
                  options={[
                    {
                      label: 'Normal',
                      value: Strength.NORMAL,
                    },
                    {
                      label: 'Baseline',
                      value: Strength.BASELINE,
                    },
                    {
                      label: 'Weak',
                      value: Strength.WEAK,
                    },
                    {
                      label: 'No',
                      value: Strength.NO,
                    },
                  ]}
                  placeholder="Select"
                  label="Left Leg"
                  name="left_leg"
                />
              </div>
            </InputFieldWrapper>
          </div>
        </MyFormWrapper>
        <MyFormWrapper
          title="Speech & Behavior
"
        >
          <div className="flex flex-col gap-4">
            <InputFieldWrapper>
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'Clear',
                    value: Speech.CLEAR,
                  },
                  {
                    label: 'Slurred',
                    value: Speech.SLURRED,
                  },
                  {
                    label: 'Incoherent',
                    value: Speech.INCOHERENT,
                  },
                  {
                    label: 'Non-Verbal',
                    value: Speech.NON_VERBAL,
                  },
                ]}
                placeholder="Select"
                label="Speech"
                name="speech"
              />
            </InputFieldWrapper>

            <InputFieldWrapper>
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'Alert',
                    value: Behavior.ALERT,
                  },
                  {
                    label: 'Drowsy',
                    value: Behavior.DROWSY,
                  },
                  {
                    label: 'Agitated',
                    value: Behavior.AGITATED,
                  },
                  {
                    label: 'Non-Disoriented',
                    value: Behavior.DISORIENTED,
                  },

                  {
                    label: 'Lethargic',
                    value: Behavior.LETHARGIC,
                  },
                  {
                    label: 'Unresponsive',
                    value: Behavior.UNRESPONSIVE,
                  },
                ]}
                placeholder="Select"
                label="Behavior"
                name="behavior"
              />
            </InputFieldWrapper>

            <InputFieldWrapper>
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'None',
                    value: DeliriumIndicators.NONE,
                  },
                  {
                    label: 'Fluctuating Attention',
                    value: DeliriumIndicators.FLUCTUATING_ATTENTION,
                  },
                  {
                    label: 'Altered Perception',
                    value: DeliriumIndicators.ALTERED_PERCEPTION,
                  },
                  {
                    label: 'Hallucinations',
                    value: DeliriumIndicators.HALLUCINATIONS,
                  },
                ]}
                placeholder="Select"
                label="Delirium Indicators"
                name="delirium_indicators"
              />
            </InputFieldWrapper>
          </div>
        </MyFormWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="text-area"
            name="notes"
            label="Additional Notes"
            placeholder="Additional Notes"
          />
        </InputFieldWrapper>
      </div>
    );
  }
);
