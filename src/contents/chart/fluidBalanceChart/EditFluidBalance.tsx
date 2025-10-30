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
import {
  AppIcon,
  AsyncState,
  Chart,
  type ChartGeneric,
  type IFluidBalance,
  type IFluidBalanceRecord,
  type ITableColumns,
  type ListQuery,
} from '@/interfaces';
import { useChartApi } from '@/apiHooks';

import { FluidBalanceFormik, getDayNightFluilds } from './helpers';

export default function EditFluidBalance({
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
      Chart.FLUID_BALANCE,
      {
        resident_id: query?.resident_id,
        chart_type: Chart.FLUID_BALANCE,
        ...values,
      },
      {
        async onSuccess() {
          if (!skipListApi) {
            await getListHander(Chart.FLUID_BALANCE, query);
          }
          onCloseHandler();
        },
      }
    );
  };

  useEffect(() => {
    if (!edit_id) return;
    getDetailsHander(Chart.FLUID_BALANCE, edit_id);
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
          title={`${edit_id ? 'Edit' : 'Add'} Fluid Balance Record`}
        >
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={FluidBalanceFormik.initialValues(
              edit_id && details ? (details as ChartGeneric<IFluidBalance>) : {}
            )}
            validationSchema={FluidBalanceFormik.validationSchema}
          >
            {({ values }) => {
              if (edit_id && detailsState === AsyncState.LOADING) {
                return (
                  <span className="text-center text-sm text-gray-500">
                    Loading...
                  </span>
                );
              }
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

                  <FluidRecordSection
                    fieldName="data.fluid_intake"
                    title="Fluid Intake"
                    fluids={values?.data?.fluid_intake}
                  />
                  <FluidRecordSection
                    fieldName="data.fluid_output"
                    title="Fluid Output"
                    fluids={values?.data?.fluid_output}
                  />
                  <SummerySection
                    fluidOutput={values?.data?.fluid_output || []}
                    fluidIntake={values?.data?.fluid_intake || []}
                  />
                  <FormSubmitButton
                    submitButton={{
                      label: 'Submit',
                    }}
                    discardButton={{ hide: true }}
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

const FluidRecordSection = memo(
  ({
    fluids,
    title,
    fieldName,
  }: {
    fluids: IFluidBalanceRecord[];
    title: string;
    fieldName: string;
  }) => {
    return (
      <MyFormWrapper title={title}>
        <FieldArray name={fieldName}>
          {({ insert, remove, push }) => {
            const TableCoumns: ITableColumns<IFluidBalanceRecord>[] = [
              {
                title: 'Time',
                render: (value, record, key) => {
                  return (
                    <div className="w-[80px]">
                      <MyInput
                        inputType="time"
                        name={`${fieldName}.${key}.time`}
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
                          'Thickened Fluids (Mild / Moderate / Severe)',
                          'Medication Fluid',
                        ]?.map((e) => ({
                          label: e,
                          value: e,
                        }))}
                        name={`${fieldName}.${key}.intake_type`}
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
                        name={`${fieldName}.${key}.amount`}
                      />
                    </div>
                  );
                },
              },
              {
                title: 'Comment',
                render: (value, record, key) => {
                  return (
                    <MyInput
                      inputType="text-area"
                      name={`${fieldName}.${key}.comment`}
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
                          insert(key + 1, FluidBalanceFormik.recordValues())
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
                <MyTable columns={TableCoumns} data={fluids || []} />
                {!fluids?.length && (
                  <MyButton
                    size="middle"
                    onClick={() => push(FluidBalanceFormik.recordValues())}
                    name="Add"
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

const SummerySection = memo(
  ({
    fluidIntake,
    fluidOutput,
  }: {
    fluidIntake: IFluidBalanceRecord[];
    fluidOutput: IFluidBalanceRecord[];
  }) => {
    const { dayFluid: dayIntake, nightFluid: nightIntake } =
      getDayNightFluilds(fluidIntake);

    const { dayFluid: dayOutput, nightFluid: nightOutput } =
      getDayNightFluilds(fluidOutput);

    const dayFluidBalance = dayIntake - dayOutput;
    const nightFluidBalance = nightIntake - nightOutput;

    return (
      <>
        <div className="flex items-center justify-between rounded-md bg-green-100 p-4">
          <div className="gpa-2 flex flex-col">
            <span className="font-semibold">Day</span>
            <div>
              <span>Total Intake: </span>
              <b>{dayIntake} ml</b>
            </div>
            <div>
              <span>Total Output: </span>
              <b>{dayOutput} ml</b>
            </div>
            <div>
              <span>Fluid Balance: </span>
              <b
                className={
                  dayFluidBalance < 0 ? 'text-red-500' : 'text-green-500'
                }
              >
                {dayFluidBalance} ml
              </b>
            </div>
          </div>

          <div className="gpa-2 flex flex-col">
            <span className="font-semibold">Night</span>
            <div>
              <span>Total Intake: </span>
              <b>{nightIntake} ml</b>
            </div>
            <div>
              <span>Total Output: </span>
              <b>{nightOutput} ml</b>
            </div>
            <div>
              <span>Fluid Balance: </span>
              <b
                className={
                  nightFluidBalance < 0 ? 'text-red-500' : 'text-green-500'
                }
              >
                {nightFluidBalance} ml
              </b>
            </div>
          </div>
        </div>
      </>
    );
  }
);
