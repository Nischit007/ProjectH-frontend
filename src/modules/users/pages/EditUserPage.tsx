import { Formik, Form } from 'formik';

import { FormSubmitButton, MyInput, PageLayout } from '@/components';
import { EmploymentType, Source, UserVisibility } from '@/interfaces';
import { UserFormik } from '../helpers';

export default function EditUserPage() {
  const onSubmit = () => {};

  return (
    <PageLayout
      title={{
        moduleName: 'Users',
        pageName: 'Create',
      }}
    >
      <div className="h-auto rounded-lg bg-white p-5">
        <h2 className="text-xl font-semibold">User Creation</h2>
        <p className="text-text-secondary text-sm">
          This page facilities the creation of a new user and ensure their
          successfu integration into the system
        </p>

        <Formik
          onSubmit={onSubmit}
          validationSchema={UserFormik.validationSchema}
          initialValues={UserFormik.initialValues()}
        >
          <Form className="mt-2 flex flex-col gap-4">
            <div className="flex w-3/4 items-center gap-4">
              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'Causal',
                    value: EmploymentType.CASUAL,
                  },
                  {
                    label: 'Full Time',
                    value: EmploymentType.FULL_TIME,
                  },
                  {
                    label: 'Part Time',
                    value: EmploymentType.PART_TIME,
                  },
                  {
                    label: 'Contracted',
                    value: EmploymentType.CONTRACTED,
                  },
                ]}
                placeholder="Select Employement Type"
                label="Employement Type"
                name="employment_type"
              />

              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'Community Program',
                    value: Source.COMMUNITY_PROGRAM,
                  },
                  {
                    label: 'External Organisation',
                    value: Source.EXTERNAL_ORGANISATION,
                  },
                  {
                    label: 'Government Program',
                    value: Source.GOVERNMENT_PROGRAM,
                  },
                  {
                    label: 'Internal Transfer',
                    value: Source.INTERNAL_TRANSFER,
                  },
                  {
                    label: 'Same Organisation',
                    value: Source.SAME_ORGANISATION,
                  },

                  {
                    label: 'Temporary Staff',
                    value: Source.TEMPORARY_STAFF,
                  },
                  {
                    label: 'University Placement',
                    value: Source.UNIVERSITY_PLACEMANT,
                  },
                ]}
                placeholder="Select Source"
                label="Source"
                name="source"
              />

              <MyInput
                inputType="select"
                isRequired
                options={[
                  {
                    label: 'Private',
                    value: UserVisibility.PRIVATE,
                  },
                  {
                    label: 'Public',
                    value: UserVisibility.PUBLIC,
                  },
                ]}
                placeholder="Select Visibility"
                label="Visibility"
                name="visibility"
              />
            </div>
            <div className="flex w-1/2 items-center gap-4">
              <MyInput
                isRequired
                placeholder="Assigned Manager"
                label="Assigned Manager"
                name="assigned_manager"
              />
              <MyInput
                isRequired
                placeholder="Designation"
                label="Designation"
                name="designation"
              />
            </div>
            <div className="flex-col gap-2">
              <h2 className="text-xl font-semibold">User Info</h2>
              <p className="text-text-secondary text-sm">
                General Information for your user
              </p>
            </div>
            <div className="text-text-secondary grid grid-cols-12 gap-4">
              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Full Name:
                </span>
              </div>
              <div className="col-span-9">
                <MyInput isRequired placeholder="Name" name="full_name" />
              </div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Email Address:
                </span>
              </div>
              <div className="col-span-9">
                <MyInput isRequired placeholder="abc@gmail.com" name="email" />
              </div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  User Name:
                </span>
              </div>
              <div className="col-span-9">
                <MyInput isRequired placeholder="User Name" name="user_name" />
              </div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Password:
                </span>
              </div>
              <div className="col-span-9">
                <MyInput isRequired placeholder="Password" name="password" />
              </div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Retype Password:
                </span>
              </div>
              <div className="col-span-9">
                <MyInput
                  isRequired
                  placeholder="Retype-password"
                  name="re_password"
                />
              </div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Phone Number:
                </span>
              </div>
              <div className="col-span-9">
                <MyInput isRequired placeholder="Phone Number" name="phone" />
              </div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Organization:
                </span>
              </div>
              <div className="col-span-9">
                <MyInput
                  isRequired
                  placeholder="Organization"
                  name="organization"
                />
              </div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Full Address:
                </span>
              </div>
              <div className="col-span-9">
                <MyInput isRequired placeholder="Full Address" name="address" />
              </div>

              <div className="col-span-3 flex items-start">
                <span className="text-sm font-medium whitespace-nowrap">
                  Description:
                </span>
              </div>
              <div className="col-span-9">
                <MyInput
                  inputType="text-area"
                  isRequired
                  placeholder="Enter description"
                  name="description"
                />
              </div>
              <div className="col-span-3 flex items-center">
                <span className="text-sm font-medium whitespace-nowrap">
                  Language:
                </span>
              </div>
              <div className="col-span-9">
                <MyInput isRequired placeholder="Language" name="language" />
              </div>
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
