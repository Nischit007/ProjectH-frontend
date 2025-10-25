import { memo, useEffect } from 'react';
import { Formik, Form, FieldArray } from 'formik';
import { useNavigate, useParams } from 'react-router';

import {
  FormSubmitButton,
  MyButton,
  MyInput,
  MyTable,
  PageLayout,
} from '@/components';
import {
  AppIcon,
  AsyncState,
  CertificateStatus,
  Params,
  type ITableColumns,
  type IUser,
} from '@/interfaces';
import { PageLinks } from '@/constants';

import { useOptionApi, useUserApi } from '@/apiHooks';

import { Options, UserFormik } from '../helpers';

export default function EditUserPage() {
  const navigate = useNavigate();
  const { id } = useParams<Params>();
  const { editHandler, getDetailsHandler, details, detailsState } =
    useUserApi();
  const {
    user: { list: userList },
    getUserOptions,
  } = useOptionApi();
  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        navigate(PageLinks.USER.LIST);
        getUserOptions();
      },
      onError: async () => {},
    });
  };

  useEffect(() => {
    if (!id) return;
    getDetailsHandler(id);
  }, [id]);

  return (
    <PageLayout
      title={{
        moduleName: 'Users',
        pageName: id ? 'Edit' : 'Create',
      }}
    >
      <div className="h-auto rounded-lg bg-white p-5">
        <Formik
          enableReinitialize
          onSubmit={onSubmit}
          validationSchema={UserFormik.validationSchema}
          initialValues={UserFormik.initialValues(id && details ? details : {})}
        >
          {({ values }) => {
            if (detailsState === AsyncState.LOADING) {
              return (
                <div className="text-text-secondary text-center text-sm">
                  Loading...
                </div>
              );
            }
            return (
              <Form className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="text-xl font-semibold">
                    User {id ? 'Edit' : 'Creation'}
                  </h2>
                  <p className="text-text-secondary text-xs">
                    This page facilities the creation of a new user and ensure
                    their successfu integration into the system
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <MyInput
                    inputType="select"
                    isRequired
                    options={Options.employmentType}
                    placeholder="Select Employement Type"
                    label="Employement Type"
                    name="employment_type"
                  />
                  <MyInput
                    inputType="select"
                    isRequired
                    options={Options.source}
                    placeholder="Select Source"
                    label="Source"
                    name="source"
                  />

                  <MyInput
                    inputType="select"
                    isRequired
                    options={Options.visibility}
                    placeholder="Select Visibility"
                    label="Visibility"
                    name="visibility"
                  />
                  <MyInput
                    placeholder="Assigned Manager"
                    label="Assigned Manager"
                    name="assigned_manager_id"
                    inputType="select"
                    options={userList?.map((e) => ({
                      label: e?.full_name,
                      value: e?.id,
                    }))}
                  />
                  {/* <MyInput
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
                    name="designation"
                  /> */}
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
                    <MyInput isRequired placeholder="Name" name="full_name" />
                  </div>
                  <div className="col-span-4"></div>
                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">
                      Email Address:
                    </span>
                  </div>
                  <div className="col-span-5">
                    <MyInput
                      disabled={!!id}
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
                      disabled={!!id}
                      placeholder="User Name"
                      name="username"
                    />
                  </div>
                  <div className="col-span-4"></div>

                  <div className="col-span-3 flex items-start">
                    <span className="text-sm whitespace-nowrap">Contact:</span>
                  </div>
                  <div className="col-span-5">
                    <MyInput
                      isRequired
                      placeholder="Phone Number"
                      name="contact"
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
                      name="full_address"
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
                      isCreatable
                      inputType="select"
                      options={Options.language.map((e) => ({
                        label: e?.label,
                        value: e?.value,
                      }))}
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
                      name="profile_photo"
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
                      name="cover_photo"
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
                    certification_summary={values?.certification_summary}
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
    certification_summary: IUser['certification_summary'];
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
                      name={`certification_summary.${key}.certification`}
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
                      name={`certification_summary.${key}.status`}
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
                      name={`certification_summary.${key}.issue_date`}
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
                      name={`certification_summary.${key}.expiry_date`}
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
                      name={`certification_summary.${key}.issued_by`}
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
