import { memo, useEffect } from 'react';

import { Formik, Form, FieldArray } from 'formik';

import { useAuthorizationApi, useHomeApi, useOptionApi } from '@/apiHooks';
import {
  AppIcon,
  AsyncState,
  type Home,
  type ITableColumns,
} from '@/interfaces';
import { FormSubmitButton, MyButton, MyInput, MyTable } from '@/components';

import { HomeFormik } from './helpers';

export default function EditHomeForm({
  onSuccess,
  editId,
}: {
  onSuccess: () => void;
  editId?: string;
}) {
  const { editHandler, getDetailsHandler, details, detailsState } =
    useHomeApi();
  const { getCurrentProfile } = useAuthorizationApi();
  const { getHomeOptions, getFloorOptions } = useOptionApi();

  useEffect(() => {
    if (!editId) return;
    getDetailsHandler(editId);
  }, [editId]);

  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        await Promise.all([
          getCurrentProfile(),
          getHomeOptions(),
          getFloorOptions(),
        ]);
        typeof onSuccess == 'function' && onSuccess();
      },
      onError: async () => {},
    });
  };

  return (
    <Formik
      enableReinitialize
      onSubmit={onSubmit}
      validationSchema={HomeFormik.validationSchema}
      initialValues={HomeFormik.initialValues(editId && details ? details : {})}
    >
      {({ values }) => {
        if (editId && detailsState === AsyncState.LOADING) {
          return (
            <div className="text-center text-sm text-gray-500">Loading...</div>
          );
        }
        return (
          <Form className="flex flex-col gap-4">
            <MyInput
              isRequired
              placeholder="Enter home name"
              label="Name"
              name="name"
            />
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">Floors</span>

              <FloorForm floors={values?.floors} />
            </div>
            <FormSubmitButton />
          </Form>
        );
      }}
    </Formik>
  );
}

const FloorForm = memo(({ floors }: { floors: Home['floors'] }) => {
  return (
    <div className="flex flex-col gap-4 rounded-md bg-white">
      <FieldArray name="floors">
        {({ insert, remove, push }) => {
          const TableCoumns: ITableColumns<any>[] = [
            {
              title: 'Name',
              render: (value, record, key) => {
                return (
                  <MyInput
                    inputType="text"
                    placeholder="Enter name"
                    name={`floors.${key}.name`}
                  />
                );
              },
            },

            {
              title: 'Action',
              render: (value, record, key) => {
                return (
                  <div className="flex items-start gap-2">
                    <MyButton
                      variant="outlined"
                      size="middle"
                      color="primary"
                      onClick={() =>
                        insert(key + 1, {
                          name: '',
                        })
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
              <MyTable columns={TableCoumns} data={floors || []} />
              {!floors?.length && (
                <MyButton
                  size="middle"
                  onClick={() =>
                    push({
                      name: '',
                    })
                  }
                  name="Add"
                  iconType={AppIcon.ADD}
                  variant="outlined"
                />
              )}
            </div>
          );
        }}
      </FieldArray>
    </div>
  );
});
