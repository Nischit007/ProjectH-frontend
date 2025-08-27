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
  BreakfastItem,
  LunchDinnerItem,
  TeaItem,
  type IFoodFluid,
  type ITableColumns,
} from '@/interfaces';
import { FoodFluidFormik } from './helpers';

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

                  <Breakfast breakfast={values?.breakfast} />
                  <MorningTea morning_tea={values?.morning_tea} />
                  <Lunch lunch={values?.lunch} />
                  <AfternoonTea afternoon_tea={values?.afternoon_tea} />
                  <Dinner dinner={values?.dinner} />
                  <Supper supper={values?.supper} />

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
const Breakfast = memo(
  ({ breakfast }: { breakfast: IFoodFluid['breakfast'] }) => {
    return (
      <MyFormWrapper title="Breakfast">
        <FieldArray name="breakfast">
          {({ insert, remove, push }) => {
            const TableCoumns: ITableColumns<any>[] = [
              {
                title: 'Food Item',
                render: (value, record, key) => {
                  return (
                    <MyInput
                      inputType="select"
                      options={[
                        {
                          label: 'Cereal',
                          value: BreakfastItem.CEREAL,
                        },
                        {
                          label: 'MILK',
                          value: BreakfastItem.MILK,
                        },
                        {
                          label: 'Yoghurt',
                          value: BreakfastItem.YOGHURT,
                        },
                        {
                          label: 'Hot Breakfast',
                          value: BreakfastItem.HOT_BREAKFAST,
                        },
                        {
                          label: 'Bread',
                          value: BreakfastItem.BREAD,
                        },
                        {
                          label: 'Fruit',
                          value: BreakfastItem.FRUIT,
                        },
                        {
                          label: 'Juice',
                          value: BreakfastItem.JUICE,
                        },
                        {
                          label: 'Supplement',
                          value: BreakfastItem.SUPPLEMENT,
                        },
                      ]}
                      name={`breakfast.${key}.food_item`}
                    />
                  );
                },
              },
              {
                title: 'Amount',
                render: (value, record, key) => {
                  return (
                    <div className="w-[100px]">
                      <MyInput
                        inputType="number"
                        name={`breakfast.${key}.amount`}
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
                      name={`breakfast.${key}.comment`}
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
                          insert(key + 1, FoodFluidFormik.breakfastValues())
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
                <MyTable columns={TableCoumns} data={breakfast || []} />
                {!breakfast?.length && (
                  <MyButton
                    size="middle"
                    onClick={() => push(FoodFluidFormik.breakfastValues())}
                    name="Add Breakfast Item"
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

const MorningTea = memo(
  ({ morning_tea }: { morning_tea: IFoodFluid['morning_tea'] }) => {
    return (
      <MyFormWrapper title="Morning Tea">
        <FieldArray name="morning_tea">
          {({ insert, remove, push }) => {
            const TableCoumns: ITableColumns<any>[] = [
              {
                title: 'Food Item',
                render: (value, record, key) => {
                  return (
                    <MyInput
                      inputType="select"
                      options={[
                        {
                          label: 'Snack',
                          value: TeaItem.SNACK,
                        },
                        {
                          label: 'Juice/Tea/Coffee',
                          value: TeaItem.JUICE_TEA_COFFEE,
                        },
                        {
                          label: 'Supplement',
                          value: TeaItem.SUPPLEMENT,
                        },
                      ]}
                      name={`morning_tea.${key}.food_item`}
                    />
                  );
                },
              },
              {
                title: 'Amount',
                render: (value, record, key) => {
                  return (
                    <div className="w-[100px]">
                      <MyInput
                        inputType="number"
                        name={`morning_tea.${key}.amount`}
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
                      name={`morning_tea.${key}.comment`}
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
                          insert(key + 1, FoodFluidFormik.morningValues())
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
                <MyTable columns={TableCoumns} data={morning_tea || []} />
                {!morning_tea?.length && (
                  <MyButton
                    size="middle"
                    onClick={() => push(FoodFluidFormik.morningValues())}
                    name="Add Morning Item"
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

const Lunch = memo(({ lunch }: { lunch: IFoodFluid['lunch'] }) => {
  return (
    <MyFormWrapper title="Lunch">
      <FieldArray name="lunch">
        {({ insert, remove, push }) => {
          const TableCoumns: ITableColumns<any>[] = [
            {
              title: 'Food Item',
              render: (value, record, key) => {
                return (
                  <MyInput
                    inputType="select"
                    options={[
                      {
                        label: 'Soup',
                        value: LunchDinnerItem.SOUP,
                      },
                      {
                        label: 'Meat',
                        value: LunchDinnerItem.MEAT,
                      },
                      {
                        label: 'Potato/Rice',
                        value: LunchDinnerItem.POTATO_RICE,
                      },
                      {
                        label: 'Vegies Salad',
                        value: LunchDinnerItem.VEGIES_SALAD,
                      },
                      {
                        label: 'Bread',
                        value: LunchDinnerItem.BREAD,
                      },
                      {
                        label: 'Fruit',
                        value: LunchDinnerItem.FRUIT,
                      },
                      {
                        label: 'Dessert',
                        value: LunchDinnerItem.DESSERT,
                      },
                      {
                        label: 'Juice',
                        value: LunchDinnerItem.JUICE,
                      },
                      {
                        label: 'Supplement',
                        value: LunchDinnerItem.SUPPLEMENT,
                      },
                      {
                        label: 'Supplement',
                        value: LunchDinnerItem.SANDWICH,
                      },
                    ]}
                    name={`lunch.${key}.food_item`}
                  />
                );
              },
            },
            {
              title: 'Amount',
              render: (value, record, key) => {
                return (
                  <div className="w-[100px]">
                    <MyInput inputType="number" name={`lunch.${key}.amount`} />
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
                    name={`lunch.${key}.comment`}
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
                        insert(key + 1, FoodFluidFormik.lunchValues())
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
              <MyTable columns={TableCoumns} data={lunch || []} />
              {!lunch?.length && (
                <MyButton
                  size="middle"
                  onClick={() => push(FoodFluidFormik.lunchValues())}
                  name="Add Lunch Item"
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
});

const AfternoonTea = memo(
  ({ afternoon_tea }: { afternoon_tea: IFoodFluid['afternoon_tea'] }) => {
    return (
      <MyFormWrapper title="Afternoon Tea">
        <FieldArray name="afternoon_tea">
          {({ insert, remove, push }) => {
            const TableCoumns: ITableColumns<any>[] = [
              {
                title: 'Food Item',
                render: (value, record, key) => {
                  return (
                    <MyInput
                      inputType="select"
                      options={[
                        {
                          label: 'Snack',
                          value: TeaItem.SNACK,
                        },
                        {
                          label: 'Juice/Tea/Coffee',
                          value: TeaItem.JUICE_TEA_COFFEE,
                        },
                        {
                          label: 'Supplement',
                          value: TeaItem.SUPPLEMENT,
                        },
                      ]}
                      name={`afternoon_tea.${key}.food_item`}
                    />
                  );
                },
              },
              {
                title: 'Amount',
                render: (value, record, key) => {
                  return (
                    <div className="w-[100px]">
                      <MyInput
                        inputType="number"
                        name={`afternoon_tea.${key}.amount`}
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
                      name={`afternoon_tea.${key}.comment`}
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
                          insert(key + 1, FoodFluidFormik.afternoonValues())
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
                <MyTable columns={TableCoumns} data={afternoon_tea || []} />
                {!afternoon_tea?.length && (
                  <MyButton
                    size="middle"
                    onClick={() => push(FoodFluidFormik.afternoonValues())}
                    name="Add Afternoon  Item"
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

const Dinner = memo(({ dinner }: { dinner: IFoodFluid['dinner'] }) => {
  return (
    <MyFormWrapper title="Dinner">
      <FieldArray name="dinner">
        {({ insert, remove, push }) => {
          const TableCoumns: ITableColumns<any>[] = [
            {
              title: 'Food Item',
              render: (value, record, key) => {
                return (
                  <MyInput
                    inputType="select"
                    options={[
                      {
                        label: 'Soup',
                        value: LunchDinnerItem.SOUP,
                      },
                      {
                        label: 'Meat',
                        value: LunchDinnerItem.MEAT,
                      },
                      {
                        label: 'Potato/Rice',
                        value: LunchDinnerItem.POTATO_RICE,
                      },
                      {
                        label: 'Vegies Salad',
                        value: LunchDinnerItem.VEGIES_SALAD,
                      },
                      {
                        label: 'Bread',
                        value: LunchDinnerItem.BREAD,
                      },
                      {
                        label: 'Fruit',
                        value: LunchDinnerItem.FRUIT,
                      },
                      {
                        label: 'Dessert',
                        value: LunchDinnerItem.DESSERT,
                      },
                      {
                        label: 'Juice',
                        value: LunchDinnerItem.JUICE,
                      },
                      {
                        label: 'Supplement',
                        value: LunchDinnerItem.SUPPLEMENT,
                      },
                      {
                        label: 'Supplement',
                        value: LunchDinnerItem.SANDWICH,
                      },
                    ]}
                    name={`dinner.${key}.food_item`}
                  />
                );
              },
            },
            {
              title: 'Amount',
              render: (value, record, key) => {
                return (
                  <div className="w-[100px]">
                    <MyInput inputType="number" name={`dinner.${key}.amount`} />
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
                    name={`dinner.${key}.comment`}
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
                        insert(key + 1, FoodFluidFormik.dinnerValues())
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
              <MyTable columns={TableCoumns} data={dinner || []} />
              {!dinner?.length && (
                <MyButton
                  size="middle"
                  onClick={() => push(FoodFluidFormik.dinnerValues())}
                  name="Add Dinner Item"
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
});

const Supper = memo(({ supper }: { supper: IFoodFluid['supper'] }) => {
  return (
    <MyFormWrapper title="Supper">
      <FieldArray name="supper">
        {({ insert, remove, push }) => {
          const TableCoumns: ITableColumns<any>[] = [
            {
              title: 'Food Item',
              render: (value, record, key) => {
                return (
                  <MyInput
                    inputType="select"
                    options={[
                      {
                        label: 'Snack',
                        value: TeaItem.SNACK,
                      },
                      {
                        label: 'Juice/Tea/Coffee',
                        value: TeaItem.JUICE_TEA_COFFEE,
                      },
                      {
                        label: 'Supplement',
                        value: TeaItem.SUPPLEMENT,
                      },
                    ]}
                    name={`supper.${key}.food_item`}
                  />
                );
              },
            },
            {
              title: 'Amount',
              render: (value, record, key) => {
                return (
                  <div className="w-[100px]">
                    <MyInput inputType="number" name={`supper.${key}.amount`} />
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
                    name={`supper.${key}.comment`}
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
                        insert(key + 1, FoodFluidFormik.supperValues())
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
              <MyTable columns={TableCoumns} data={supper || []} />
              {!supper?.length && (
                <MyButton
                  size="middle"
                  onClick={() => push(FoodFluidFormik.supperValues())}
                  name="Add Supper Item"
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
});
