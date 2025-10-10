import * as yup from 'yup';

import { type ICareplanEvalutation } from '@/interfaces';

export const CareplanEvaluateFormik = {
  initialValues: (values?: Partial<ICareplanEvalutation>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    date: values?.date,
    next_evaluation_due: values?.next_evaluation_due,
    note: values?.note,
  }),
  validationSchema: yup.object().shape({
    date: yup.string().required(' '),
    next_evaluation_due: yup.string().required(' '),
    note: yup.string().required(' '),
  }),
};
