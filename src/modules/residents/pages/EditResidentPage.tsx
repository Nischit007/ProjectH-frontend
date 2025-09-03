import { useEffect } from 'react';
import { useNavigate, useParams, type Params } from 'react-router';
import { Formik, Form } from 'formik';

import { FormSubmitButton, MyInput, MyLoader, PageLayout } from '@/components';
import { AsyncState, ResidentLevel } from '@/interfaces';
import { useResidentApi } from '@/apiHooks';
import { getLanguages, getResidentStatusOptions, getUserTitle } from '@/utils';
import { PageLinks } from '@/constants';

import {
  GenderOptions,
  ResidentFormik,
  ResidentGroupOptions,
} from '../helpers';

export default function EditResidentPage() {
  const { id } = useParams<Params>();
  const isEdit = !!id;
  const {
    createHandler,
    getDetailsHander,
    details,
    editHandler,
    detailsState,
  } = useResidentApi();
  const navigate = useNavigate();
  const onSubmit = async (values: any) => {
    if (isEdit) {
      await editHandler(id, values, {
        onSuccess: async () => {
          navigate(PageLinks.RESIDENT.LIST);
        },
      });
    } else {
      await createHandler(values, {
        onSuccess: async () => {
          navigate(PageLinks.RESIDENT.LIST);
        },
      });
    }
  };

  useEffect(() => {
    if (!isEdit) return;
    getDetailsHander(id);
  }, [isEdit, id]);

  return (
    <PageLayout
      title={{
        moduleName: 'Residents',
        pageName: isEdit ? 'Edit' : 'Create',
      }}
    >
      <div className="h-auto rounded-lg bg-white p-5">
        {isEdit && detailsState === AsyncState.LOADING && <MyLoader />}
        <Formik
          enableReinitialize
          onSubmit={onSubmit}
          validationSchema={ResidentFormik.validationSchema}
          initialValues={ResidentFormik.initialValues(isEdit ? details : {})}
        >
          <Form className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-semibold">Resident Information</h2>
              <p className="text-text-secondary text-sm">General Information</p>
            </div>
            <div className="text-text-secondary grid grid-cols-12 gap-4">
              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Title:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  isCreatable
                  inputType="select"
                  options={getUserTitle()}
                  name="title"
                />
              </div>
              <div className="col-span-4"></div>
              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">First Name:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  placeholder="Enter first name"
                  name="first_name"
                />
              </div>
              <div className="col-span-4"></div>
              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Middle Name:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  placeholder="Enter middle name"
                  name="middle_name"
                />
              </div>
              <div className="col-span-4"></div>
              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Last Name:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  placeholder="Enter last name"
                  name="last_name"
                />
              </div>
              <div className="col-span-4"></div>
              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Phone No.:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="+61 " name="phone" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Gender:</span>
              </div>

              <div className="col-span-5">
                <MyInput
                  inputType="select"
                  isRequired
                  options={GenderOptions}
                  placeholder="Gender"
                  name="gender"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">
                  Date of Birth:
                </span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  inputType="date"
                  placeholder="Date of birth"
                  name="birth_date"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Languages:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  options={getLanguages()}
                  inputType="select"
                  isCreatable
                  placeholder="Languages"
                  name="languages"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Level:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  inputType="select"
                  isRequired
                  options={[
                    {
                      label: 'Floor 1',
                      value: ResidentLevel.FLOOR_1,
                    },
                    {
                      label: 'Floor 2',
                      value: ResidentLevel.FLOOR_2,
                    },
                    {
                      label: 'Floor 3',
                      value: ResidentLevel.FLOOR_3,
                    },
                    {
                      label: 'Floor 4',
                      value: ResidentLevel.FLOOR_4,
                    },
                  ]}
                  placeholder="Select Level"
                  name="level"
                />
              </div>
              <div className="col-span-4"></div>
              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Room No.:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Room Number" name="room" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Groups:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  inputType="select"
                  isRequired
                  options={ResidentGroupOptions}
                  name="groups"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Status:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  inputType="select"
                  isRequired
                  options={getResidentStatusOptions()}
                  placeholder="Select Status"
                  name="status"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Photo:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  name="photo"
                  inputType="upload"
                  multiple
                  accept=".png,.jpg,.pdf,.doc"
                  maxCount={3}
                  buttonText="Upload Files"
                />
              </div>
              <div className="col-span-4"></div>
            </div>

            <FormSubmitButton
              discardButton={{
                onClick: () => navigate(PageLinks.RESIDENT.LIST),
              }}
            />
          </Form>
        </Formik>
      </div>
    </PageLayout>
  );
}
