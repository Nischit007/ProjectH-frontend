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
import {
  AppIcon,
  FoodFluidAmount,
  type IFoodFluid,
  type ITableColumns,
} from '@/interfaces';
import { FoodFluidAmountLabels } from '@/utils';

import {
  BreakfastItems,
  FoodFluidFormik,
  LunchDinnerItems,
  TeaItems,
} from './helpers';

export default function EditFoodFluid() {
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
          width={800}
          className="bg-gray-50"
          onCancel={() => setOpen(false)}
          title="Add Food and Fluid Record"
        >
          <Formik
            onSubmit={onSubmit}
            initialValues={FoodFluidFormik.initialValues({})}
            validationSchema={FoodFluidFormik.validationSchema}
          >
            {({ values }) => {
              const Forms = [
                {
                  title: 'Breakfast',
                  name: 'breakfast',
                  options: BreakfastItems,
                  data: values?.breakfast,
                },
                {
                  title: 'Morning Tea',
                  name: 'morning_tea',
                  options: TeaItems,
                  data: values?.morning_tea,
                },
                {
                  title: 'Lunch',
                  name: 'lunch',
                  options: LunchDinnerItems,
                  data: values?.lunch,
                },
                {
                  title: 'Afternoon tea',
                  name: 'afternoon_tea',
                  options: TeaItems,
                  data: values?.afternoon_tea,
                },
                {
                  title: 'Dinner',
                  name: 'dinner',
                  options: LunchDinnerItems,
                  data: values?.dinner,
                },
                {
                  title: 'Supper',
                  name: 'supper',
                  options: TeaItems,
                  data: values?.supper,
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
