import { useState } from 'react';
import { Form, Formik } from 'formik';

import { FormSubmitButton, MyButton, MyInput, MyModal } from '@/components';
import { AppIcon, ConsciousState, OxygenTherapy } from '@/interfaces';
import { VitalSignsFormik } from './helpers';
import { ConsciousStateLabel, OxygenTherapyLabels } from '@/utils';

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
                  inputSize="middle"
                  inputType="number"
                  placeholder="00"
                  name="temperature"
                  addonAfter="°C"
                  label="Temperature"
                />

                <MyInput
                  inputSize="middle"
                  inputType="number"
                  placeholder="00"
                  name="heart_rate"
                  addonAfter="bpm"
                  label="Heart rate"
                />
              </div>

              <MyInput
                inputSize="middle"
                inputType="number"
                placeholder="00"
                name="respiratory_rate"
                addonAfter="bpm"
                label="Respiratory rate"
              />
              <div className="flex flex-col gap-1">
                <span className="text-brand-blue font-medium">
                  Blood pressure
                </span>
                <div className="flex items-center gap-2">
                  <MyInput
                    inputSize="middle"
                    inputType="number"
                    placeholder="00"
                    name="blood_pressure.systolic"
                    addonAfter="mmHg"
                    label="Systolic"
                  />

                  <MyInput
                    inputSize="middle"
                    inputType="number"
                    placeholder="00"
                    name="blood_pressure.diastolic"
                    addonAfter="mmHg"
                    label="Diastolic"
                  />
                </div>
              </div>

              <MyInput
                inputType="select"
                options={[
                  {
                    label: OxygenTherapyLabels[OxygenTherapy.RA],
                    value: OxygenTherapy.RA,
                  },
                  {
                    label: OxygenTherapyLabels[OxygenTherapy.NP],
                    value: OxygenTherapy.NP,
                  },
                  {
                    label: OxygenTherapyLabels[OxygenTherapy.HUDSON_MASK],
                    value: OxygenTherapy.HUDSON_MASK,
                  },
                  {
                    label: OxygenTherapyLabels[OxygenTherapy.OTHER],
                    value: OxygenTherapy.OTHER,
                  },
                ]}
                placeholder="Select oxygen therapy"
                label="Oxygen therapy"
                name="oxygen_therapy"
              />
              <div className="flex items-center gap-2">
                <MyInput
                  inputSize="middle"
                  inputType="number"
                  placeholder="00"
                  name="o2_saturation"
                  addonAfter="%"
                  label="O₂ saturation"
                />

                <MyInput
                  inputSize="middle"
                  inputType="number"
                  placeholder="00"
                  name="o2_flow_rate"
                  addonAfter="L/min"
                  label="O₂ flow rate"
                />
              </div>
              <div className="flex items-center gap-2">
                <MyInput
                  inputSize="middle"
                  inputType="number"
                  placeholder="00"
                  name="weight"
                  addonAfter="kg"
                  label="Weight"
                />

                <MyInput
                  inputSize="middle"
                  inputType="number"
                  placeholder="00"
                  name="bgl"
                  addonAfter="mmol/l"
                  label="BGL (Blood Glucose Level)"
                />
              </div>
              <MyInput
                inputType="select"
                options={[
                  {
                    label: ConsciousStateLabel[ConsciousState.ALERT],
                    value: ConsciousState.ALERT,
                  },
                  {
                    label: ConsciousStateLabel[ConsciousState.VERBAL],
                    value: ConsciousState.VERBAL,
                  },
                  {
                    label: ConsciousStateLabel[ConsciousState.PAIN],
                    value: ConsciousState.PAIN,
                  },
                  {
                    label: ConsciousStateLabel[ConsciousState.UNRESPONSIVE],
                    value: ConsciousState.UNRESPONSIVE,
                  },
                ]}
                placeholder="Select Conscious State"
                label="Conscious state"
                name="conscious_state"
              />

              <MyInput
                inputSize="middle"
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
          </Formik>
        </MyModal>
      )}
    </>
  );
}
