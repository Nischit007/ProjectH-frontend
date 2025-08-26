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
  LeftArm,
  LeftEye,
  LeftEyeSize,
  LeftLeg,
  RightArm,
  RightEye,
  RightEyeSize,
  RightLeg,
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
        <MyFormWrapper title="Glasgow Coma Scale (GCS)">
          <div className="flex flex-col gap-4">
            <InputFieldWrapper>
              <MyInput
                inputType="date"
                name="date"
                label="Date"
                placeholder="Select date"
              />
            </InputFieldWrapper>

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
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: '1mm',
                    value: RightEyeSize.ONE,
                  },
                  {
                    label: '2mm',
                    value: RightEyeSize.TWO,
                  },
                  {
                    label: '3mm',
                    value: RightEyeSize.THREE,
                  },
                  {
                    label: '4mm',
                    value: RightEyeSize.FOUR,
                  },
                  {
                    label: '5mm',
                    value: RightEyeSize.FIVE,
                  },
                  {
                    label: '6mm',
                    value: RightEyeSize.SIX,
                  },
                  {
                    label: '7mm',
                    value: RightEyeSize.SEVEN,
                  },
                ]}
                placeholder="Select"
                label="Right Eye Size"
                name="right_eye_size"
              />
            </InputFieldWrapper>

            <InputFieldWrapper>
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: '1mm',
                    value: LeftEyeSize.ONE,
                  },
                  {
                    label: '2mm',
                    value: LeftEyeSize.TWO,
                  },
                  {
                    label: '3mm',
                    value: LeftEyeSize.THREE,
                  },
                  {
                    label: '4mm',
                    value: LeftEyeSize.FOUR,
                  },
                  {
                    label: '5mm',
                    value: LeftEyeSize.FIVE,
                  },
                  {
                    label: '6mm',
                    value: LeftEyeSize.SIX,
                  },
                  {
                    label: '7mm',
                    value: LeftEyeSize.SEVEN,
                  },
                ]}
                placeholder="Select"
                label="Left Eye Size"
                name="left_eye_size"
              />
            </InputFieldWrapper>

            <InputFieldWrapper>
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'Normal',
                    value: RightEye.NORMAL,
                  },
                  {
                    label: 'Slow',
                    value: RightEye.SLOW,
                  },
                  {
                    label: 'No',
                    value: RightEye.NO,
                  },
                ]}
                placeholder="Select"
                label="Right Eye Reaction to light"
                name="right_eye_reaction"
              />
            </InputFieldWrapper>

            <InputFieldWrapper>
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'Normal',
                    value: LeftEye.NORMAL,
                  },
                  {
                    label: 'Slow',
                    value: LeftEye.SLOW,
                  },
                  {
                    label: 'No',
                    value: LeftEye.NO,
                  },
                ]}
                placeholder="Select"
                label="Left Eye Reaction to light"
                name="left_eye_reaction"
              />
            </InputFieldWrapper>
          </div>
        </MyFormWrapper>

        <MyFormWrapper
          title="Limb Strength Assessment
"
        >
          <div className="flex flex-col gap-4">
            <InputFieldWrapper>
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'Normal',
                    value: RightArm.NORMAL,
                  },
                  {
                    label: 'Baseline',
                    value: RightArm.BASELINE,
                  },
                  {
                    label: 'Weak',
                    value: RightArm.WEAK,
                  },
                  {
                    label: 'No',
                    value: RightArm.NO,
                  },
                ]}
                placeholder="Select"
                label="Right Arm"
                name="right_arm"
              />
            </InputFieldWrapper>

            <InputFieldWrapper>
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'Normal',
                    value: LeftArm.NORMAL,
                  },
                  {
                    label: 'Baseline',
                    value: LeftArm.BASELINE,
                  },
                  {
                    label: 'Weak',
                    value: LeftArm.WEAK,
                  },
                  {
                    label: 'No',
                    value: LeftArm.NO,
                  },
                ]}
                placeholder="Select"
                label="Left Arm"
                name="left_arm"
              />
            </InputFieldWrapper>

            <InputFieldWrapper>
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'Normal',
                    value: RightLeg.NORMAL,
                  },
                  {
                    label: 'Baseline',
                    value: RightLeg.BASELINE,
                  },
                  {
                    label: 'Weak',
                    value: RightLeg.WEAK,
                  },
                  {
                    label: 'No',
                    value: RightLeg.NO,
                  },
                ]}
                placeholder="Select"
                label="Right Leg"
                name="right_leg"
              />
            </InputFieldWrapper>

            <InputFieldWrapper>
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'Normal',
                    value: LeftLeg.NORMAL,
                  },
                  {
                    label: 'Baseline',
                    value: LeftLeg.BASELINE,
                  },
                  {
                    label: 'Weak',
                    value: LeftLeg.WEAK,
                  },
                  {
                    label: 'No',
                    value: LeftLeg.NO,
                  },
                ]}
                placeholder="Select"
                label="Left Leg"
                name="left_leg"
              />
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
