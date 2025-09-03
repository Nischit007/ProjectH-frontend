import { useNavigate } from 'react-router';
import { Formik, Form } from 'formik';

import { FormSubmitButton, MyInput, PageLayout } from '@/components';
import { ResidentLevel, ResidentStatusEnum } from '@/interfaces';
import { useResidentApi } from '@/apiHooks';
import { getLanguages, getUserTitle } from '@/utils';
import { PageLinks } from '@/constants';

import {
  GenderOptions,
  ResidentFormik,
  ResidentGroupOptions,
} from '../helpers';

export default function EditResidentPage() {
  const { createHandler } = useResidentApi();
  const navigate = useNavigate();
  const onSubmit = async (values: any) => {
    await createHandler(values, {
      onSuccess: async () => {
        navigate(PageLinks.RESIDENT.LIST);
      },
    });
  };
  return (
    <PageLayout
      title={{
        moduleName: 'Residents',
        pageName: 'Create',
      }}
    >
      <div className="h-auto rounded-lg bg-white p-5">
        <Formik
          onSubmit={onSubmit}
          validationSchema={ResidentFormik.validationSchema}
          initialValues={ResidentFormik.initialValues()}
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
                <span className="text-sm whitespace-nowrap">Full Address:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Address" name="address" />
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
                <span className="text-sm whitespace-nowrap">Room No.:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Room Number" name="room" />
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
                  options={[
                    {
                      label: 'Active',
                      value: ResidentStatusEnum.ACTIVE,
                    },
                    {
                      label: 'Hospital',
                      value: ResidentStatusEnum.HOSPITAL,
                    },
                    {
                      label: 'Social Leave',
                      value: ResidentStatusEnum.SOCIAL_LEAVE,
                    },
                    {
                      label: 'Discharge',
                      value: ResidentStatusEnum.DISCHARGED,
                    },
                    {
                      label: 'Deceased',
                      value: ResidentStatusEnum.DECEASED,
                    },
                  ]}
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

            <FormSubmitButton />
          </Form>
        </Formik>
      </div>
    </PageLayout>
  );
}
