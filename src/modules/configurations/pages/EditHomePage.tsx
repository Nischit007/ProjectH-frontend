import { Formik, Form, FieldArray } from 'formik';
import { useNavigate } from 'react-router';

import {
  FormSubmitButton,
  MyButton,
  MyInput,
  MyTable,
  PageLayout,
} from '@/components';
import { PageLinks } from '@/constants';

import { useHomeApi } from '@/apiHooks';

import { HomeFormik } from '../helpers';
import { AppIcon, type Home, type ITableColumns } from '@/interfaces';
import { memo } from 'react';

export default function EditHomePage() {
  const navigate = useNavigate();
  const { createHandler } = useHomeApi();
  const { getListHander: getHomeHandler } = useHomeApi();
  const onSubmit = async (values: any) => {
    await createHandler(values, {
      onSuccess: async () => {
        navigate(PageLinks.HOME.LIST);
        await getHomeHandler();
      },
      onError: async () => {},
    });
  };

  return (
    <PageLayout
      title={{
        moduleName: 'Home',
        pageName: 'Create',
      }}
    >
      <div className="h-auto rounded-lg bg-white p-5">
        <Formik
          onSubmit={onSubmit}
          validationSchema={HomeFormik.validationSchema}
          initialValues={HomeFormik.initialValues()}
        >
          {({ values }) => {
            return (
              <Form className="flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-4">
                  <MyInput
                    isRequired
                    placeholder="Enter home name"
                    label="Name"
                    name="name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Floors</span>

                  <FloorForm floors={values?.floors} />
                </div>
                <FormSubmitButton />
              </Form>
            );
          }}
        </Formik>
      </div>
    </PageLayout>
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
