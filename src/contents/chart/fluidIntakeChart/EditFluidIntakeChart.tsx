import { memo, useEffect, useState } from 'react';
import { Formik, Form, FieldArray } from 'formik';

import {
  FormSubmitButton,
  MyButton,
  MyFormWrapper,
  MyInput,
  MyModal,
  MyTable,
} from '@/components';
import { useChartApi } from '@/apiHooks';
import {
  AppIcon,
  AsyncState,
  Chart,
  type ChartGeneric,
  type IFluidIntake,
  type ITableColumns,
  type ListQuery,
} from '@/interfaces';
import { FluidIntakeFormik } from './helpers';

export default function EditFluidIntakeChart({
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
      Chart.FLUID_INTAKE,
      {
        resident_id: query?.resident_id,
        chart_type: Chart.FLUID_INTAKE,
        ...values,
      },
      {
        async onSuccess() {
          if (!skipListApi) {
            await getListHander(Chart.FLUID_INTAKE, query);
          }
          onCloseHandler();
        },
      }
    );
  };

  useEffect(() => {
    if (!edit_id) return;
    getDetailsHander(Chart.FLUID_INTAKE, edit_id);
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
          width={800}
          className="bg-gray-50"
          onCancel={() => setOpen(false)}
          title={`${edit_id ? 'Edit' : 'Add'} Fluid Intake Record`}
        >
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={FluidIntakeFormik.initialValues(
              edit_id && details ? (details as ChartGeneric<IFluidIntake>) : {}
            )}
            validationSchema={FluidIntakeFormik.validationSchema}
          >
            {edit_id && detailsState === AsyncState.LOADING ? (
              <span className="text-center text-sm text-gray-500">
                Loading...
              </span>
            ) : (
              ({ values }) => {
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
                        name="data.type"
                        inputType="radio"
                        radioOptions={[
                          {
                            label: 'Fluid Restriction',
                            value: 'restriction',
                          },
                          {
                            label: 'Target',
                            value: 'target',
                          },
                        ]}
                        label="Type"
                        addonAfter="ml"
                        inputSize="middle"
                      />

                      <MyInput
                        isRequired
                        name="data.amount"
                        inputType="number"
                        label="Amount"
                        addonAfter="ml"
                        inputSize="middle"
                      />
                    </div>
                    <FluidIntakeRecord
                      fluid_intake_record={values?.data?.fluid_intake_record}
                    />

                    <FormSubmitButton
                      discardButton={{ hide: true }}
                      submitButton={{
                        label: 'Submit',
                      }}
                    />
                  </Form>
                );
              }
            )}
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
        <FieldArray name="data.fluid_intake_record">
          {({ insert, remove, push }) => {
            const TableCoumns: ITableColumns<any>[] = [
              {
                title: 'Time',
                render: (value, record, key) => {
                  return (
                    <div className="w-[80px]">
                      <MyInput
                        inputType="time"
                        name={`data.fluid_intake_record.${key}.time`}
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
                        name={`data.fluid_intake_record.${key}.fluid_type`}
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
                        name={`data.fluid_intake_record.${key}.amount`}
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
      </MyFormWrapper>
    );
  }
);
