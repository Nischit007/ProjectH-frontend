import { useEffect, useState } from 'react';
import { Form, Formik } from 'formik';

import { FormSubmitButton, MyButton, MyInput, MyModal } from '@/components';
import {
  AppIcon,
  AsyncState,
  Chart,
  ConsciousState,
  OxygenTherapy,
  type ChartGeneric,
  type IVitalSign,
  type ListQuery,
} from '@/interfaces';
import { ConsciousStateLabel, OxygenTherapyLabels } from '@/utils';
import { useChartApi } from '@/apiHooks';

import { VitalSignsFormik } from './helpers';

export default function EditVitalSigns({
  query,
  edit_id,
  onClose,
  skipListApi,
}: {
  query: ListQuery;
  edit_id?: string;
  skipListApi?: boolean;

  onClose?: () => void;
}) {
  const [open, setOpen] = useState(edit_id || skipListApi || false);

  const {
    details,
    detailsState,
    editHandler,
    getDetailsHander,
    getListHander,
  } = useChartApi();
  const onSubmit = async (values: any) => {
    await editHandler(
      Chart.VITAL_SIGN,
      {
        resident_id: query?.resident_id,
        chart_type: Chart.VITAL_SIGN,
        ...values,
      },
      {
        async onSuccess() {
          if (!skipListApi) {
            await getListHander(Chart.VITAL_SIGN, query);
          }
          onCloseHandler();
        },
      }
    );
  };

  useEffect(() => {
    if (!edit_id) return;
    getDetailsHander(Chart.VITAL_SIGN, edit_id);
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
          onCancel={() => setOpen(false)}
          title={`${edit_id ? 'Edit' : 'Add'} Vital Signs`}
        >
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={VitalSignsFormik.initialValues(
              edit_id && details ? (details as ChartGeneric<IVitalSign>) : {}
            )}
            validationSchema={VitalSignsFormik.validationSchema}
          >
            {edit_id && detailsState === AsyncState.LOADING ? (
              <span className="text-center text-sm text-gray-500">
                Loading...
              </span>
            ) : (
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
                    name="data.temperature"
                    addonAfter="°C"
                    label="Temperature"
                  />

                  <MyInput
                    inputSize="middle"
                    inputType="number"
                    placeholder="00"
                    name="data.heart_rate"
                    addonAfter="bpm"
                    label="Heart rate"
                  />
                </div>

                <MyInput
                  inputSize="middle"
                  inputType="number"
                  placeholder="00"
                  name="data.respiratory_rate"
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
                      name="data.blood_pressure.systolic"
                      addonAfter="mmHg"
                      label="Systolic"
                    />

                    <MyInput
                      inputSize="middle"
                      inputType="number"
                      placeholder="00"
                      name="data.blood_pressure.diastolic"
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
                  name="data.oxygen_therapy"
                />
                <div className="flex items-center gap-2">
                  <MyInput
                    inputSize="middle"
                    inputType="number"
                    placeholder="00"
                    name="data.o2_saturation"
                    addonAfter="%"
                    label="O₂ saturation"
                  />

                  <MyInput
                    inputSize="middle"
                    inputType="number"
                    placeholder="00"
                    name="data.o2_flow_rate"
                    addonAfter="L/min"
                    label="O₂ flow rate"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <MyInput
                    inputSize="middle"
                    inputType="number"
                    placeholder="00"
                    name="data.weight"
                    addonAfter="kg"
                    label="Weight"
                  />

                  <MyInput
                    inputSize="middle"
                    inputType="number"
                    placeholder="00"
                    name="data.bgl"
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
                  name="data.conscious_state"
                />

                <MyInput
                  inputSize="middle"
                  name="data.notes"
                  placeholder="E.g., any discomfort, straining, unusual appearance, assistance required."
                  label="Additional notes"
                  inputType="text-area"
                />
                <FormSubmitButton
                  discardButton={{
                    hide: true,
                  }}
                  submitButton={{
                    label: 'Submit',
                  }}
                />
              </Form>
            )}
          </Formik>
        </MyModal>
      )}
    </>
  );
}
