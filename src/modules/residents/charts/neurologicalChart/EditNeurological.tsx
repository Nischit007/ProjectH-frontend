import { memo, useMemo, useState } from 'react';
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
  Behavior,
  DeliriumIndicators,
  LeftArm,
  LeftEye,
  LeftLeg,
  RightArm,
  RightEye,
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
        <InputFieldWrapper>
          <MyInput
            inputType="number"
            inputSize="large"
            name="eye"
            label="Eye Size"
            placeholder="Size (mm)"
            addonAfter="mm"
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
            label="Right Eye"
            name="right_eye"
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
            label="Left Eye"
            name="left_eye"
          />
        </InputFieldWrapper>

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
