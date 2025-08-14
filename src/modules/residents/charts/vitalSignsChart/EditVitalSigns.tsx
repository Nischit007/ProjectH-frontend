import { memo, useState } from 'react';
import { Form, Formik } from 'formik';

import { FormSubmitButton, MyButton, MyInput, MyModal } from '@/components';
import {
  AppIcon,
  Color,
  ConsciousState,
  OxygenTherapy,
  Type,
} from '@/interfaces';
import { VitalSignsFormik } from './helpers';

export default function EditVitalSigns() {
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
        <MyModal onCancel={() => setOpen(false)} title="Add Vital Signs">
          <Formik
            onSubmit={onSubmit}
            initialValues={VitalSignsFormik.initialValues()}
            validationSchema={VitalSignsFormik.validationSchema}
          >
            {({ values }) => {
              return (
                <Form className="flex flex-col gap-4">
                  <MyInput
                    inputSize="middle"
                    isRequired
                    name="date"
                    label="Date"
                    inputType="date"
                  />
                  <div className="flex items-center gap-2">
                    <MyInput
                      isRequired
                      inputSize="middle"
                      inputType="number"
                      placeholder="00"
                      name="temperature"
                      addonAfter="°C"
                      label="Temperature"
                    />

                    <MyInput
                      isRequired
                      inputSize="middle"
                      inputType="number"
                      placeholder="00"
                      name="heart_rate"
                      addonAfter="bpm"
                      label="Heart Rate"
                    />
                  </div>

                  <MyInput
                    isRequired
                    inputSize="middle"
                    inputType="number"
                    placeholder="00"
                    name="respiratory_rate"
                    addonAfter="bpm"
                    label="Respiratory Rate"
                  />
                  <span className="text-brand-blue font-medium">
                    Blood Pressure
                  </span>
                  <div className="flex items-center gap-2">
                    <MyInput
                      isRequired
                      inputSize="middle"
                      inputType="number"
                      placeholder="00"
                      name="blood_pressure.systolic"
                      addonAfter="mmHg"
                      label="Systolic"
                    />

                    <MyInput
                      isRequired
                      inputSize="middle"
                      inputType="number"
                      placeholder="00"
                      name="blood_pressure.diastolic"
                      addonAfter="mmHg"
                      label="Diastolic"
                    />
                  </div>

                  <MyInput
                    inputType="select"
                    isRequired
                    options={[
                      {
                        label: 'RA',
                        value: OxygenTherapy.RA,
                      },
                      {
                        label: 'NP',
                        value: OxygenTherapy.NP,
                      },
                      {
                        label: 'Hudson Mask',
                        value: OxygenTherapy.HUDSON_MASK,
                      },
                      {
                        label: 'Other',
                        value: OxygenTherapy.OTHER,
                      },
                    ]}
                    placeholder="Select Oxygen Therapy"
                    label="Oxygen Therapy"
                    name="oxygen_therapy"
                  />
                  <div className="flex items-center gap-2">
                    <MyInput
                      isRequired
                      inputSize="middle"
                      inputType="number"
                      placeholder="00"
                      name="o2_saturation"
                      addonAfter="%"
                      label="O₂ Saturation"
                    />

                    <MyInput
                      isRequired
                      inputSize="middle"
                      inputType="number"
                      placeholder="00"
                      name="o2_flow_rate"
                      addonAfter="L/min"
                      label="O₂ Flow Rate"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <MyInput
                      isRequired
                      inputSize="middle"
                      inputType="number"
                      placeholder="00"
                      name="weight"
                      addonAfter="Kg"
                      label="Weight"
                    />

                    <MyInput
                      isRequired
                      inputSize="middle"
                      inputType="number"
                      placeholder="00"
                      name="bgl"
                      addonAfter="mmol/l"
                      label="BGL"
                    />
                  </div>
                  <MyInput
                    inputType="select"
                    isRequired
                    options={[
                      {
                        label: 'Alert',
                        value: ConsciousState.ALERT,
                      },
                      {
                        label: 'Verbal',
                        value: ConsciousState.VERBAL,
                      },
                      {
                        label: 'Pain',
                        value: ConsciousState.PAIN,
                      },
                      {
                        label: 'Unresponsive',
                        value: ConsciousState.UNRESPONSIVE,
                      },
                    ]}
                    placeholder="Select Conscious State"
                    label="Conscious State"
                    name="conscious_state"
                  />

                  <MyInput
                    inputSize="middle"
                    isRequired
                    name="notes"
                    placeholder="E.g., any discomfort, straining, unusual appearance, assistance required."
                    label="Additional notes"
                    inputType="text-area"
                  />
                  <FormSubmitButton
                    discardButton={{
                      onClick: () => setOpen(false),
                    }}
                  />
                </Form>
              );
            }}
          </Formik>
        </MyModal>
      )}
    </>
  );
}
