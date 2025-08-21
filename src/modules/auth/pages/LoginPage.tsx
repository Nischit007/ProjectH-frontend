import { useNavigate } from 'react-router';
import { Form, Formik } from 'formik';
import * as yup from 'yup';

import { PageLinks } from '@/constants';
import { useAppDispatch } from '@/hooks';
import { MyButton, MyInput } from '@/components';
import { AuthState, updateAuthenticationState } from '@/store/app';

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const FormikValues = {
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: yup.object().shape({
      email: yup.string().email('invalid email').required('required'),
      password: yup.string().required('required'),
    }),
  };

  function onSubmit() {
    dispatch(updateAuthenticationState(AuthState.AUTHROIZED));
    navigate(PageLinks.SYSTEM.DASHBOARD);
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
            <Form className="flex flex-col gap-5">
              <MyInput
                name="email"
                inputType="text"
                placeholder="Enter email adddress"
              />
              <MyInput
                name="password"
                inputType="password"
                placeholder="Enter password"
              />
              <MyButton
                color="primary"
                size="middle"
                htmlType="submit"
                block
                name="LOGIN"
              />
              <span className="text-brand-blue text-xs">Forget password?</span>
            </Form>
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
