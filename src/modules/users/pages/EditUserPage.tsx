import { Formik, Form } from 'formik';

import { FormSubmitButton, MyInput, PageLayout } from '@/components';
import {
  EmploymentType,
  Source,
  UserStatus,
  UserVisibility,
} from '@/interfaces';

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
        <Formik
          onSubmit={onSubmit}
          validationSchema={UserFormik.validationSchema}
          initialValues={UserFormik.initialValues()}
        >
          <Form className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-semibold">User Creation</h2>
              <p className="text-text-secondary text-xs">
                This page facilities the creation of a new user and ensure their
                successfu integration into the system
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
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

            <div className="flex-col gap-1">
              <h2 className="text-xl font-semibold">User Info</h2>
              <p className="text-text-secondary text-xs">
                General Information for your user
              </p>
            </div>
            <div className="text-text-secondary grid grid-cols-12 gap-4">
              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Full Name:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Name" name="full_name" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">
                  Email Address:
                </span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="abc@gmail.com" name="email" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">User Name:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="User Name" name="user_name" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Password:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  placeholder="Password"
                  inputType="password"
                  name="password"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">
                  Retype Password:
                </span>
              </div>
              <div className="col-span-5">
                <MyInput
                  inputType="password"
                  isRequired
                  placeholder="Retype-password"
                  name="re_password"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Phone Number:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Phone Number" name="phone" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Organization:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  placeholder="Organization"
                  name="organization"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Full Address:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Full Address" name="address" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-start">
                <span className="text-sm whitespace-nowrap">Description:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  inputType="text-area"
                  isRequired
                  placeholder="Enter description"
                  name="description"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Language:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Language" name="language" />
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

            <div className="flex-col gap-1">
              <h2 className="text-xl font-semibold">User Certification</h2>
              <p className="text-text-secondary text-xs">
                Certification Summary
              </p>
            </div>
            <div className="text-text-secondary grid grid-cols-12 gap-4">
              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">
                  Certification:
                </span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  placeholder="Certification"
                  name="certification"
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
                      value: UserStatus.ACTIVE,
                    },
                    {
                      label: 'Expired',
                      value: UserStatus.EXPIRED,
                    },
                  ]}
                  placeholder="Select Status"
                  name="status"
                />
              </div>
              <div className="col-span-4"></div>
              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Issue Date:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  inputType="date"
                  placeholder="Select date"
                  name="issue_date"
                />
              </div>
              <div className="col-span-4"></div>
              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Expiry Date:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  inputType="date"
                  placeholder="Select date"
                  name="expiry_date"
                />
              </div>
              <div className="col-span-4"></div>
              <div className="col-span-3 flex items-center">
                <span className="text-sm whitespace-nowrap">Issued By:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Issued By" name="issued_by" />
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
