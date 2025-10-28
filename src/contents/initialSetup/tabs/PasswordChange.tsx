import { Form, Formik, type FormikBag, type FormikHelpers } from 'formik';
import * as yup from 'yup';

import { FormSubmitButton, MyInput } from '@/components';
import { useAuthorizationApi } from '@/apiHooks';

export default function PasswordChange({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const { passwordChangeHandler } = useAuthorizationApi();
  const onSubmit = async (values: any, helpers: FormikHelpers<any>) => {
    helpers?.setSubmitting(true);
    await passwordChangeHandler(values, {
      onSuccess: async () => {
        onSuccess();
        helpers?.setSubmitting(false);
      },
      onError: async () => {
        helpers?.setSubmitting(false);
      },
    });
  };

  return (
    <Formik
      enableReinitialize
      onSubmit={onSubmit}
      validationSchema={yup.object().shape({
        password: yup.string().required(' '),
      })}
      initialValues={{ password: '' }}
    >
      {({ isSubmitting }) => (
        <Form className="flex flex-col gap-4">
          <MyInput
            isRequired
            placeholder="Enter new password"
            label="New Password"
            inputType="password"
            name="password"
          />
          <FormSubmitButton
            submitButton={{
              loading: isSubmitting,
            }}
          />
        </Form>
      )}
    </Formik>
  );
}
