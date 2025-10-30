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
  FoodFluidAmount,
  type ChartGeneric,
  type IFoodFluid,
  type ITableColumns,
  type ListQuery,
} from '@/interfaces';
import { FoodFluidAmountLabels } from '@/utils';
import { useChartApi } from '@/apiHooks';

import {
  BreakfastItems,
  FoodFluidFormik,
  LunchDinnerItems,
  TeaItems,
} from './helpers';

export default function EditFoodFluid({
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
      Chart.FOOD_FLUIDS,
      {
        resident_id: query?.resident_id,
        chart_type: Chart.FOOD_FLUIDS,
        ...values,
      },
      {
        async onSuccess() {
          if (!skipListApi) {
            await getListHander(Chart.FOOD_FLUIDS, query);
          }
          onCloseHandler();
        },
      }
    );
  };

  useEffect(() => {
    if (!edit_id) return;
    getDetailsHander(Chart.FOOD_FLUIDS, edit_id);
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
          title={`${edit_id ? 'Edit' : 'Add'} Food and Fluid Record`}
        >
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={FoodFluidFormik.initialValues(
              edit_id && details ? (details as ChartGeneric<IFoodFluid>) : {}
            )}
            validationSchema={FoodFluidFormik.validationSchema}
          >
            {edit_id && detailsState === AsyncState.LOADING ? (
              <span className="text-center text-sm text-gray-500">
                Loading...
              </span>
            ) : (
              ({ values }) => {
                const Forms = [
                  {
                    title: 'Breakfast',
                    name: 'data.breakfast',
                    options: BreakfastItems,
                    data: values?.data?.breakfast,
                  },
                  {
                    title: 'Morning Tea',
                    name: 'data.morning_tea',
                    options: TeaItems,
                    data: values?.data?.morning_tea,
                  },
                  {
                    title: 'Lunch',
                    name: 'data.lunch',
                    options: LunchDinnerItems,
                    data: values?.data?.lunch,
                  },
                  {
                    title: 'Afternoon tea',
                    name: 'data.afternoon_tea',
                    options: TeaItems,
                    data: values?.data?.afternoon_tea,
                  },
                  {
                    title: 'Dinner',
                    name: 'data.dinner',
                    options: LunchDinnerItems,
                    data: values?.data?.dinner,
                  },
                  {
                    title: 'Supper',
                    name: 'data.supper',
                    options: TeaItems,
                    data: values?.data?.supper,
                  },
                ];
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
                    {Forms?.map((e, key) => {
                      return (
                        <FoodItemSection
                          key={key}
                          data={e?.data}
                          name={e?.name}
                          options={e?.options}
                          title={e?.title}
                        />
                      );
                    })}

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

const FoodItemSection = memo(
  ({
    name,
    title,
    options,
    data,
  }: {
    name: string;
    title: string;
    options: string[];
    data: IFoodFluid['breakfast'];
  }) => {
    return (
      <MyFormWrapper title={title}>
        <FieldArray name={name}>
          {({ insert, remove, push }) => {
            const TableCoumns: ITableColumns<any>[] = [
              {
                title: 'Food Item',
                render: (value, record, key) => {
                  return (
                    <div className="w-[200px]">
                      <MyInput
                        isCreatable
                        inputType="select"
                        options={options?.map((e) => ({
                          label: e,
                          value: e,
                        }))}
                        name={`${name}.${key}.item`}
                      />
                    </div>
                  );
                },
              },
              {
                title: 'Amount',
                render: (value, record, key) => {
                  return (
                    <div className="w-[100px]">
                      <MyInput
                        inputType="select"
                        options={[
                          {
                            label: FoodFluidAmountLabels[FoodFluidAmount.ONE],
                            value: FoodFluidAmount.ONE,
                          },
                          {
                            label:
                              FoodFluidAmountLabels[
                                FoodFluidAmount.POINT_SEVEN_FIVE
                              ],
                            value: FoodFluidAmount.POINT_SEVEN_FIVE,
                          },
                          {
                            label:
                              FoodFluidAmountLabels[FoodFluidAmount.POINT_FIVE],
                            value: FoodFluidAmount.POINT_FIVE,
                          },
                          {
                            label:
                              FoodFluidAmountLabels[
                                FoodFluidAmount.POINT_TWO_FIVE
                              ],
                            value: FoodFluidAmount.POINT_TWO_FIVE,
                          },
                          {
                            label: FoodFluidAmountLabels[FoodFluidAmount.ZERO],
                            value: FoodFluidAmount.ZERO,
                          },
                        ]}
                        name={`${name}.${key}.amount`}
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
                      name={`${name}.${key}.comment`}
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
                          insert(key + 1, FoodFluidFormik.fieldValues())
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
                <MyTable columns={TableCoumns} data={data || []} />
                {!data?.length && (
                  <MyButton
                    size="middle"
                    onClick={() => push(FoodFluidFormik.fieldValues())}
                    name="Add Item"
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
