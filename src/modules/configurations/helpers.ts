import * as yup from 'yup';

import { type Home } from '@/interfaces';

export const HomeFormik = {
  initialValues: (values?: Partial<Home>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    name: values?.name,
    floors: values?.floors || [],
  }),
  validationSchema: yup.object().shape({
    name: yup.string().required(' '),
    floors: yup.array(
      yup.object().shape({
        name: yup.string().required(' '),
      })
    ),
  }),
};
