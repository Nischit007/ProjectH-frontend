import { Formik, Form } from 'formik';

import { FormSubmitButton, MyInput, PageLayout } from '@/components';
import {
  ResidentGender,
  ResidentGroupEnum,
  ResidentLevel,
  ResidentStatusEnum,
} from '@/interfaces';
import { ResidentFormik } from '../helpers';

export default function EditResidentPage() {
  const onSubmit = () => {};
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
            <div className="flex flex-col gap-2">
              <h2 className="text-xl font-semibold">Resident Info</h2>
              <p className="text-text-secondary text-xs">General Information</p>
            </div>
            <div className="text-text-secondary grid grid-cols-12 gap-4">
              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Full Name:
                </span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Name" name="full_name" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Email:
                </span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="abc@gmail.com" name="email" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Phone No.:
                </span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="+61 " name="phone" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Address:
                </span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Address" name="address" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Gender:
                </span>
              </div>

              <div className="col-span-5">
                <MyInput
                  inputType="select"
                  isRequired
                  options={[
                    {
                      label: 'Male',
                      value: ResidentGender.MALE,
                    },
                    {
                      label: 'Female',
                      value: ResidentGender.FEMALE,
                    },
                    {
                      label: 'Non-Binary',
                      value: ResidentGender.NON_BINARY,
                    },
                    {
                      label: 'Transgender Male',
                      value: ResidentGender.TRANSGENDER_MALE,
                    },
                    {
                      label: 'Transgender Female',
                      value: ResidentGender.TRANSGENDER_FEMALE,
                    },

                    {
                      label: 'Genderqueer',
                      value: ResidentGender.GENDERQUEER,
                    },
                    {
                      label: 'Agender',
                      value: ResidentGender.AGENDER,
                    },
                    {
                      label: 'Intersex',
                      value: ResidentGender.AGENDER,
                    },
                    {
                      label: 'Two Spirit',
                      value: ResidentGender.AGENDER,
                    },
                    {
                      label: 'Prefer Not To Say',
                      value: ResidentGender.AGENDER,
                    },
                  ]}
                  placeholder="Gender"
                  name="gender"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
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
                <span className="text-sm font-medium whitespace-nowrap">
                  Languages:
                </span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Languages" name="languages" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Room No.:
                </span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Room Number" name="room" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Level:
                </span>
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
                <span className="text-sm font-medium whitespace-nowrap">
                  Group:
                </span>
              </div>
              <div className="col-span-5">
                <MyInput
                  inputType="select"
                  isRequired
                  options={[
                    {
                      label: 'Permanent',
                      value: ResidentGroupEnum.PERMANENT,
                    },
                    {
                      label: 'Respite',
                      value: ResidentGroupEnum.RESPITE,
                    },
                    {
                      label: 'Palliative',
                      value: ResidentGroupEnum.PALLIATIVE,
                    },
                    {
                      label: 'Transitional',
                      value: ResidentGroupEnum.TRANSITIONAL,
                    },
                    {
                      label: 'Dementia Specific',
                      value: ResidentGroupEnum.DEMENTIA_SPECIFIC,
                    },
                  ]}
                  placeholder="Select Group"
                  name="group"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Status:
                </span>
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
                <span className="text-sm font-medium whitespace-nowrap">
                  Photo:
                </span>
              </div>
              <div className="col-span-9">
                <MyInput
                  name="photo"
                  inputType="upload"
                  multiple
                  accept=".png,.jpg,.pdf,.doc"
                  maxCount={3}
                  buttonText="Upload Files"
                />
              </div>
            </div>

            <FormSubmitButton />
          </Form>
        </Formik>
      </div>
    </PageLayout>
  );
}
