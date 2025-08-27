import { memo, useState } from 'react';
import { Formik, Form, FieldArray } from 'formik';

import {
  FormSubmitButton,
  MyButton,
  MyFormWrapper,
  MyInput,
  MyModal,
  MyTable,
} from '@/components';
import { AppIcon, type IFluidIntake, type ITableColumns } from '@/interfaces';
import { FluidIntakeFormik } from './helpers';

export default function EditFluidIntakeChart() {
  const onSubmit = () => {};
  const [open, setOpen] = useState(false);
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
          title="Add Fluid Intake Record"
        >
          <Formik
            onSubmit={onSubmit}
            initialValues={FluidIntakeFormik.initialValues({})}
            validationSchema={FluidIntakeFormik.validationSchema}
          >
            {({ values }) => {
              return (
                <Form className="flex flex-col gap-4">
                  <MyInput
                    isRequired
                    name="date"
                    inputType="date"
                    label="Date"
                  />
                  <div className="flex items-center gap-2">
                    <MyInput
                      isRequired
                      name="fluid_restriction"
                      inputType="number"
                      label="Fluid Restriction"
                      addonAfter="ml"
                      inputSize="middle"
                    />

                    <MyInput
                      isRequired
                      name="target"
                      inputType="number"
                      label="Target"
                      addonAfter="ml"
                      inputSize="middle"
                    />
                  </div>
                  <FluidIntakeRecord
                    fluid_intake_record={values?.fluid_intake_record}
                  />

                  <FormSubmitButton discardButton={{ hide: true }} />
                </Form>
              );
            }}
          </Formik>
        </MyModal>
      )}
    </>
  );
}

// Fluid Intake section
const FluidIntakeRecord = memo(
  ({
    fluid_intake_record,
  }: {
    fluid_intake_record: IFluidIntake['fluid_intake_record'];
  }) => {
    return (
      <MyFormWrapper title="Fluid Intake Record">
        <div className="overflow-x-scroll">
          <FieldArray name="fluid_intake_record">
            {({ insert, remove, push }) => {
              const TableCoumns: ITableColumns<any>[] = [
                {
                  title: 'Time',
                  render: (value, record, key) => {
                    return (
                      <div className="w-[80px]">
                        <MyInput
                          inputType="time"
                          name={`fluid_intake_record.${key}.time`}
                        />
                      </div>
                    );
                  },
                },
                {
                  title: 'Intake type',
                  render: (value, record, key) => {
                    return (
                      <div className="min-w-[150px]">
                        <MyInput
                          inputType="select"
                          isCreatable
                          options={[
                            'Tea',
                            'Coffee',
                            'Juice',
                            'Milk',
                            'Soup / Broth',
                            'Oral Nutritional Supplement',
                            'Soft Drink (e.g., Coke, Sprite)',
                            'Smoothie',
                            'Ice Cream / Custard',
                            'Jelly',
                            'Yoghurt',
                            'Thickened Fluids – Mildly Thick',
                            'Thickened Fluids – Moderately Thick',
                            'Thickened Fluids – Extremely Thick (Pudding)',
                          ]?.map((e) => ({
                            label: e,
                            value: e,
                          }))}
                          name={`fluid_intake_record.${key}.fluid_type`}
                        />
                      </div>
                    );
                  },
                },
                {
                  title: 'Amount(ml)',
                  render: (value, record, key) => {
                    return (
                      <div className="w-[100px]">
                        <MyInput
                          addonAfter="ml"
                          inputType="number"
                          name={`fluid_intake_record.${key}.amount`}
                        />
                      </div>
                    );
                  },
                },

                {
                  title: 'Action',
                  render: (value, record, key) => {
                    return (
                      <div className="flex items-center gap-2">
                        <MyButton
                          variant="outlined"
                          size="middle"
                          color="primary"
                          onClick={() =>
                            insert(key + 1, FluidIntakeFormik.intakeValues())
                          }
                          iconType={AppIcon.ADD}
                        />
                        <MyButton
                          onClick={() => remove(key)}
                          variant="outlined"
                          size="middle"
                          color="red"
                          iconType={AppIcon.DELETE}
                        />
                      </div>
                    );
                  },
                },
              ];
              return (
                <div>
                  <MyTable
                    columns={TableCoumns}
                    data={fluid_intake_record || []}
                  />
                  {!fluid_intake_record?.length && (
                    <MyButton
                      size="middle"
                      onClick={() => push(FluidIntakeFormik.intakeValues())}
                      name="Add Fluid Intake Record"
                      iconType={AppIcon.ADD}
                      variant="outlined"
                    />
                  )}
                </div>
              );
            }}
          </FieldArray>
        </div>
      </MyFormWrapper>
    );
  }
);
