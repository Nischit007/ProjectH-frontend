import * as yup from 'yup';

import { DocumentCategory, type IDocument } from '@/interfaces';

export const DocumentFormik = {
  initialValues: (values?: Partial<IDocument>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    resident_id: values?.resident?.id,
    file_name: values?.file_name,
    title: values?.title,
    category: values?.category || DocumentCategory.MEDICAL,
  }),
  validationSchema: yup.object().shape({
    resident_id: yup.string().required(' '),
    file_name: yup.string().required(' '),
    category: yup.string().required(' '),
  }),
};
