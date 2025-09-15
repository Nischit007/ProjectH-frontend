import { Formik, Form } from 'formik';
import { useNavigate } from 'react-router';

import { FormSubmitButton, MyInput, PageLayout } from '@/components';
import { PageLinks } from '@/constants';

import { useTenantApi } from '@/apiHooks';

import { TenantFormik } from '../helpers';

export default function EditTenantPage() {
  const navigate = useNavigate();
  const { createHandler } = useTenantApi();
  const onSubmit = async (values: any) => {
    await createHandler(values, {
      onSuccess: async () => {
        navigate(PageLinks.TENANT.LIST);
      },
      onError: async () => {},
    });
  };

  return (
    <PageLayout
      title={{
        moduleName: 'Tenants',
        pageName: 'Create',
      }}
    >
      <div className="h-auto rounded-lg bg-white p-5">
        <Formik
          onSubmit={onSubmit}
          validationSchema={TenantFormik.validationSchema}
          initialValues={TenantFormik.initialValues()}
        >
          <Form className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-semibold">Tenant Creation</h2>
              <p className="text-text-secondary text-xs">
                This page facilities the creation of a new tenant and ensure
                their successfu integration into the system
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <MyInput
                isRequired
                placeholder="Enter tenant name"
                label="Name"
                name="tenant_name"
              />
              <MyInput
                isRequired
                placeholder="Enter tenant email"
                label="Email"
                name="tenant_email"
              />
              <MyInput
                placeholder="Enter tenant website"
                label="Website"
                name="tenant_website"
              />
              <MyInput
                placeholder="Enter tenant website"
                label="Contact"
                name="tenant_contact"
              />
            </div>

            <div className="flex-col gap-1">
              <h2 className="text-xl font-semibold">Tenant Admin Info</h2>
              <p className="text-text-secondary text-xs">
                General Information for tenant admin
              </p>
            </div>
            <div className="text-text-secondary grid grid-cols-12 gap-4">
              <div className="col-span-3 flex items-start">
                <span className="text-sm whitespace-nowrap">Full Name:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="Name" name="user_full_name" />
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
                  name="user_email"
                />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-start">
                <span className="text-sm whitespace-nowrap">User Name:</span>
              </div>
              <div className="col-span-5">
                <MyInput isRequired placeholder="User Name" name="username" />
              </div>
              <div className="col-span-4"></div>

              <div className="col-span-3 flex items-start">
                <span className="text-sm whitespace-nowrap">Phone Number:</span>
              </div>
              <div className="col-span-5">
                <MyInput
                  isRequired
                  placeholder="Phone Number"
                  name="user_contact"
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
