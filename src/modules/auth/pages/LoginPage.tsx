import { Form, Formik, type FormikHelpers } from 'formik';
import { useNavigate } from 'react-router';
import { useState } from 'react';
import * as yup from 'yup';

import { MyButton, MyInput } from '@/components';
import { useAuthorizationApi } from '@/apiHooks';
import { PageLinks } from '@/constants';
import { UserType } from '@/interfaces';

interface Payload {
  username: string;
  password: string;
  type: UserType;
}

export default function LoginPage() {
  const { loginHandler, getCurrentProfile } = useAuthorizationApi();
  const navigate = useNavigate();
  const [isError, setError] = useState('');

  const FormikValues = {
    initialValues: {
      password: '',
      username: '',
      type: UserType.ADMIN,
    } as Payload,
    validationSchema: yup.object().shape({
      username: yup.string().required('required'),
      password: yup.string().required('required'),
    }),
  };

  async function onSubmit(
    values: Payload,
    { setSubmitting, setFieldError }: FormikHelpers<Payload>
  ) {
    setError('');
    await loginHandler(values, {
      async onSuccess() {
        navigate(PageLinks.SYSTEM.DASHBOARD);
        await getCurrentProfile();
        setSubmitting(false);
      },
      async onError(err) {
        setFieldError('username', ' ');
        setFieldError('password', ' ');
        setError(new Error(err).message);
        setSubmitting(false);
      },
    });
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-r from-[#e9ecef] from-[50%] to-[#f3f4f7] to-[50%]">
      <div className="grid h-[500px] min-w-[800px] grid-cols-1 overflow-hidden rounded-xl bg-white sm:grid-cols-2">
        {/* Login form container */}
        <div className="flex flex-col gap-5 bg-white p-10">
          <div className="flex flex-col gap-5">
            <h2 className="text-xl font-bold">Login</h2>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold">
                Login to you account
              </span>
              <p className="text-text-secondary text-xs">
                Thank you for get back, let's access our system.
              </p>
            </div>
          </div>
          <Formik
            initialValues={FormikValues.initialValues}
            validationSchema={FormikValues.validationSchema}
            onSubmit={onSubmit}
          >
            {({ isSubmitting }) => {
              return (
                <Form className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    {isError && (
                      <span className="text-sm font-medium text-red-500">
                        *{isError}
                      </span>
                    )}
                    <MyInput
                      name="type"
                      inputType="radio"
                      radioOptions={[
                        {
                          label: 'Super Admin',
                          value: UserType.SUPER_ADMIN,
                        },
                        {
                          label: 'Tenant',
                          value: UserType.ADMIN,
                        },
                      ]}
                    />
                    <MyInput
                      name="username"
                      label="Username"
                      inputType="text"
                      isRequired
                      placeholder="Enter username"
                    />
                    <MyInput
                      isRequired
                      label="Password"
                      name="password"
                      inputType="password"
                      placeholder="Enter password"
                    />
                  </div>

                  <MyButton
                    color="primary"
                    size="middle"
                    htmlType="submit"
                    block
                    loading={isSubmitting}
                    name="LOGIN"
                  />
                  <span className="text-brand-blue text-xs">
                    Forget password?
                  </span>
                </Form>
              );
            }}
          </Formik>
        </div>

        {/* Login image container */}
        <div className="bg-brand-blue relative order-first flex items-center justify-center sm:order-last">
          <div className="absolute left-[-25px] h-[50px] w-[50px] rounded-full bg-white p-2 shadow-2xl">
            <img alt="logo" src="images/logo/Logo-sm.svg" />
          </div>
          <img
            // className="h-[300px]"
            alt="login-image"
            src="images/misc/login.png"
          />
        </div>
      </div>
    </div>
  );
}
