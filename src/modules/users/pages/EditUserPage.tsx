import { memo } from 'react';
import { Formik, Form, FieldArray } from 'formik';
import { useNavigate } from 'react-router';

import {
  FormSubmitButton,
  MyButton,
  MyInput,
  MyTable,
  PageLayout,
} from '@/components';
import {
  AppIcon,
  CertificateStatus,
  UserEmploymentType,
  UserRole,
  UserSource,
  UserVisibility,
  type ITableColumns,
  type IUser,
} from '@/interfaces';
import { PageLinks } from '@/constants';

import { useUserApi } from '@/apiHooks';

import { UserFormik } from '../helpers';

export default function EditUserPage() {
  const navigate = useNavigate();
  const { createHandler } = useUserApi();
  const onSubmit = async (values: any) => {
    await createHandler(values, {
      onSuccess: async () => {
        navigate(PageLinks.USER.LIST);
      },
      onError: async () => {},
    });
  };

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
          {({ values, errors }) => {
            console.log(errors);
            return (
              <Form className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="text-xl font-semibold">User Creation</h2>
                  <p className="text-text-secondary text-xs">
                    This page facilities the creation of a new user and ensure
                    their successfu integration into the system
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <MyInput
                    inputType="select"
                    isRequired
                    options={[
                      {
                        label: 'Causal',
                        value: UserEmploymentType.CASUAL,
                      },
                      {
                        label: 'Full Time',
                        value: UserEmploymentType.FULL_TIME,
                      },
                      {
                        label: 'Part Time',
                        value: UserEmploymentType.PART_TIME,
                      },
                      {
                        label: 'Contracted',
                        value: UserEmploymentType.CONTRACTED,
                      },
                    ]}
                    placeholder="Select Employement Type"
                    label="Employement Type"
                    name="employmentType"
                  />
                  <MyInput
                    inputType="select"
                    isRequired
                    options={[
                      {
                        label: 'Community Program',
                        value: UserSource.COMMUNITY_PROGRAM,
                      },
                      {
                        label: 'External Organisation',
                        value: UserSource.EXTERNAL_ORGANISATION,
                      },
                      {
                        label: 'Government Program',
                        value: UserSource.GOVERNMENT_PROGRAM,
                      },
                      {
                        label: 'Internal Transfer',
                        value: UserSource.INTERNAL_TRANSFER,
                      },
                      {
                        label: 'Same Organisation',
                        value: UserSource.SAME_ORGANISATION,
                      },

                      {
                        label: 'Temporary Staff',
                        value: UserSource.TEMPORARY_STAFF,
                      },
                      {
                        label: 'University Placement',
                        value: UserSource.UNIVERSITY_PLACEMANT,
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
                    name="assignedManagerId"
                  />
                  <MyInput
                    isRequired
                    placeholder="Designation"
                    label="Designation"
                    inputType="select"
                    options={[
                      {
                        label: 'Care Staff',
                        value: UserRole.CARE_STAFF,
                      },
                      {
                        label: 'Clinical Manager',
                        value: UserRole.CLINICAL_MANAGER,
                      },
                      {
                        label: 'Doctor',
                        value: UserRole.DOCTOR,
                      },
                      {
                        label: 'Registered Nurse',
                        value: UserRole.REGISTERED_NURSE,
                      },
                      {
                        label: 'Super Admin',
                        value: UserRole.SUPER_ADMIN,
                      },
                    ]}
                    name="designations"
                  />
                </div>

                <div className="flex-col gap-1">
                  <h2 className="text-xl font-semibold">User Info</h2>
                  <p className="text-text-secondary text-xs">
                    General Information for your user
                  </p>
                </div>
                <div className="text-text-secondary grid grid-cols-12 gap-4">
                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">
                      Full Name:
                    </span>
                  </div>
                  <div className="col-span-5">
                    <MyInput isRequired placeholder="Name" name="fullName" />
                  </div>
                  <div className="col-span-4"></div>
                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">
                      Email Address:
                    </span>
                  </div>
                  <div className="col-span-5">
                    <MyInput
                      isRequired
                      placeholder="abc@gmail.com"
                      name="email"
                    />
                  </div>
                  <div className="col-span-4"></div>

                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">
                      User Name:
                    </span>
                  </div>
                  <div className="col-span-5">
                    <MyInput
                      isRequired
                      placeholder="User Name"
                      name="username"
                    />
                  </div>
                  <div className="col-span-4"></div>

                  <div className="col-span-3 flex items-start">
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
                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">
                      Phone Number:
                    </span>
                  </div>
                  <div className="col-span-5">
                    <MyInput
                      isRequired
                      placeholder="Phone Number"
                      name="phoneNumber"
                    />
                  </div>
                  <div className="col-span-4"></div>

                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">
                      Organization:
                    </span>
                  </div>
                  <div className="col-span-5">
                    <MyInput
                      isRequired
                      placeholder="Organization"
                      name="organization"
                    />
                  </div>
                  <div className="col-span-4"></div>

                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">
                      Full Address:
                    </span>
                  </div>
                  <div className="col-span-5">
                    <MyInput
                      isRequired
                      placeholder="Full Address"
                      name="fullAddress"
                    />
                  </div>
                  <div className="col-span-4"></div>

                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">
                      Description:
                    </span>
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

                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">Language:</span>
                  </div>
                  <div className="col-span-5">
                    <MyInput
                      isRequired
                      placeholder="Language"
                      name="language"
                    />
                  </div>
                  <div className="col-span-4"></div>

                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">Photo:</span>
                  </div>
                  <div className="col-span-5">
                    <MyInput
                      name="profilePhoto"
                      inputType="upload"
                      multiple
                      accept=".png,.jpg,.pdf,.doc"
                      maxCount={3}
                      buttonText="Upload Files"
                    />
                  </div>
                  <div className="col-span-4"></div>

                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">
                      Cover Photo:
                    </span>
                  </div>
                  <div className="col-span-5">
                    <MyInput
                      name="coverPhoto"
                      inputType="upload"
                      multiple
                      accept=".png,.jpg,.pdf,.doc"
                      maxCount={3}
                      buttonText="Upload Files"
                    />
                  </div>
                  <div className="col-span-4"></div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex-col gap-1">
                    <h2 className="text-xl font-semibold">
                      User Certification
                    </h2>
                    <p className="text-text-secondary text-xs">
                      Certification Summary
                    </p>
                  </div>
                  <CertificationSummary
                    certification_summary={values?.certificationSummary}
                  />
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

const CertificationSummary = memo(
  ({
    certification_summary,
  }: {
    certification_summary: IUser['certificationSummary'];
  }) => {
    return (
      <div className="flex flex-col gap-4 rounded-md bg-white">
        <FieldArray name="certification_summary">
          {({ insert, remove, push }) => {
            const TableCoumns: ITableColumns<any>[] = [
              {
                title: 'Certification',
                render: (value, record, key) => {
                  return (
                    <MyInput
                      inputType="text"
                      placeholder="Enter certification name"
                      name={`certificationSummary.${key}.certification`}
                    />
                  );
                },
              },
              {
                title: 'Status',
                render: (value, record, key) => {
                  return (
                    <MyInput
                      inputType="select"
                      options={[
                        {
                          label: 'Active',
                          value: CertificateStatus.ACTIVE,
                        },
                        {
                          label: 'Expiry',
                          value: CertificateStatus.EXPIRED,
                        },
                      ]}
                      name={`certificationSummary.${key}.status`}
                    />
                  );
                },
              },

              {
                title: 'Issue Date',
                render: (value, record, key) => {
                  return (
                    <MyInput
                      inputType="date"
                      name={`certificationSummary.${key}.issueDate`}
                    />
                  );
                },
              },
              {
                title: 'Expiry date',
                render: (value, record, key) => {
                  return (
                    <MyInput
                      inputType="date"
                      name={`certificationSummary.${key}.expiryDate`}
                    />
                  );
                },
              },

              {
                title: 'Issued By',
                render: (value, record, key) => {
                  return (
                    <MyInput
                      placeholder="Enter issued by name"
                      name={`certificationSummary.${key}.issuedBy`}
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
                          insert(key + 1, UserFormik.certificationValues())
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
                <MyTable
                  columns={TableCoumns}
                  data={certification_summary || []}
                />
                {!certification_summary?.length && (
                  <MyButton
                    size="middle"
                    onClick={() => push(UserFormik.certificationValues())}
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
  }
);
