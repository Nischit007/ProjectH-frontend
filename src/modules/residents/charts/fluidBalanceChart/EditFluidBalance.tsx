import { memo, useState, useMemo } from 'react';
import { Formik, Form, FieldArray } from 'formik';

import {
  FormSubmitButton,
  MyButton,
  MyFormWrapper,
  MyInput,
  MyModal,
  MyTable,
} from '@/components';

import { AppIcon, type IFluidBalance, type ITableColumns } from '@/interfaces';
import { FluidBalanceFormik } from './helpers';

export default function EditFluidBalance() {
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
          title="Add Fluid Balance Record"
        >
          <Formik
            onSubmit={onSubmit}
            initialValues={FluidBalanceFormik.initialValues({})}
            validationSchema={FluidBalanceFormik.validationSchema}
          >
            {({ values }) => {
              // Calculate totals
              const totalIntake = useMemo(
                () =>
                  values.fluid_intake?.reduce(
                    (sum, item) => sum + (Number(item.amount) || 0),
                    0
                  ) || 0,
                [values.fluid_intake]
              );

              const totalOutput = useMemo(
                () =>
                  values.fluid_output?.reduce(
                    (sum, item) => sum + (Number(item.amount) || 0),
                    0
                  ) || 0,
                [values.fluid_output]
              );

              const fluidBalance = totalIntake - totalOutput;

              return (
                <Form className="flex flex-col gap-4">
                  <div>
                    <MyInput
                      isRequired
                      name="date"
                      inputType="date"
                      label="Date"
                    />
                  </div>

                  <FluidIntakeSection fluid_intake={values?.fluid_intake} />
                  <FluidOutputSection fluid_output={values?.fluid_output} />

                  <div className="flex items-center justify-between rounded-md bg-green-100 p-4">
                    <div className="gpa-2 flex flex-col">
                      <span className="font-semibold">Day</span>
                      <div>
                        <span>Total Intake: </span>
                        <b>{totalIntake} ml</b>
                      </div>
                      <div>
                        <span>Total Output: </span>
                        <b>{totalOutput} ml</b>
                      </div>
                      <div>
                        <span>Fluid Balance: </span>
                        <b
                          className={
                            fluidBalance < 0 ? 'text-red-500' : 'text-green-500'
                          }
                        >
                          {fluidBalance} ml
                        </b>
                      </div>
                    </div>

                    <div className="gpa-2 flex flex-col">
                      <span className="font-semibold">Night</span>
                      <div>
                        <span>Total Intake: </span>
                        <b>{totalIntake} ml</b>
                      </div>
                      <div>
                        <span>Total Output: </span>
                        <b>{totalOutput} ml</b>
                      </div>
                      <div>
                        <span>Fluid Balance: </span>
                        <b
                          className={
                            fluidBalance < 0 ? 'text-red-500' : 'text-green-500'
                          }
                        >
                          {fluidBalance} ml
                        </b>
                      </div>
                    </div>
                  </div>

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
const FluidIntakeSection = memo(
  ({ fluid_intake }: { fluid_intake: IFluidBalance['fluid_intake'] }) => {
    return (
      <MyFormWrapper title="Fluid Intake">
        <div className="flex flex-col gap-4 overflow-x-scroll overflow-y-scroll rounded-md bg-white p-2">
          <FieldArray name="fluid_intake">
            {({ insert, remove, push }) => {
              const TableCoumns: ITableColumns<any>[] = [
                {
                  title: 'Time',
                  render: (value, record, key) => {
                    return (
                      <MyInput
                        inputType="time"
                        name={`fluid_intake.${key}.time`}
                      />
                    );
                  },
                },
                {
                  title: 'Intake type',
                  render: (value, record, key) => {
                    return (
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
                          'Thickened Fluids (Mild / Moderate / Severe)',
                          'Medication Fluid',
                        ]?.map((e) => ({
                          label: e,
                          value: e,
                        }))}
                        name={`fluid_intake.${key}.intake_type`}
                      />
                    );
                  },
                },
                {
                  title: 'Amount(ml)',
                  render: (value, record, key) => {
                    return (
                      <MyInput
                        addonAfter="ml"
                        inputType="number"
                        name={`fluid_intake.${key}.amount`}
                        onChange={(e) => {}}
                      />
                    );
                  },
                },
                {
                  title: 'Comment',
                  render: (value, record, key) => {
                    return (
                      <MyInput
                        inputType="text-area"
                        name={`fluid_intake.${key}.comment`}
                      />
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
                            insert(key + 1, FluidBalanceFormik.intakeValues())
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
                  <MyTable columns={TableCoumns} data={fluid_intake || []} />
                  {!fluid_intake?.length && (
                    <MyButton
                      size="middle"
                      onClick={() => push(FluidBalanceFormik.intakeValues())}
                      name="Add Fluid Intake"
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

// Fluid Output section
const FluidOutputSection = memo(
  ({ fluid_output }: { fluid_output: IFluidBalance['fluid_output'] }) => {
    return (
      <MyFormWrapper title="Fluid Output">
        <div className="flex flex-col gap-4 overflow-x-scroll overflow-y-scroll rounded-md bg-white p-2">
          <FieldArray name="fluid_output">
            {({ insert, remove, push }) => {
              const TableCoumns: ITableColumns<any>[] = [
                {
                  title: 'Time',
                  render: (value, record, key) => {
                    return (
                      <MyInput
                        inputType="time"
                        name={`fluid_output.${key}.time`}
                      />
                    );
                  },
                },
                {
                  title: 'Output type',
                  render: (value, record, key) => {
                    return (
                      <MyInput
                        inputType="select"
                        isCreatable
                        options={[
                          'Voided Urine',
                          'Incontinence of Urine',
                          'Emptied Catheter',
                          'Vomit',
                          'Diarrhoea',
                          'Wound Drain (e.g., JP drain, VAC dressing)',
                          'Stoma Output (e.g., Ileostomy, Colostomy)',
                          'Nasogastric Aspiration (NG Tube)',
                          'Haemodialysis Output',
                          'Drainage Bottle (e.g., Chest Drain)',
                          'Excessive Sweating (if quantifiable)',
                        ]?.map((e) => ({
                          label: e,
                          value: e,
                        }))}
                        name={`fluid_output.${key}.output_type`}
                      />
                    );
                  },
                },
                {
                  title: 'Amount(ml)',
                  render: (value, record, key) => {
                    return (
                      <MyInput
                        addonAfter="ml"
                        inputType="number"
                        name={`fluid_output.${key}.amount`}
                        onChange={(e) => {}}
                      />
                    );
                  },
                },
                {
                  title: 'Comment',
                  render: (value, record, key) => {
                    return (
                      <MyInput
                        inputType="text-area"
                        name={`fluid_output.${key}.comment`}
                      />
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
                            insert(key + 1, FluidBalanceFormik.outputValues())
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
                  <MyTable columns={TableCoumns} data={fluid_output || []} />
                  {!fluid_output?.length && (
                    <MyButton
                      size="middle"
                      onClick={() => push(FluidBalanceFormik.outputValues())}
                      name="Add Fluid Output"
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
