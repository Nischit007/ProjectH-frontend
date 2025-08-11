import { DocumentCategory, type IDocument } from '@/interfaces';
import * as yup from 'yup';



export const DocumentFormik = {
  initialValues: (values?: Partial<IDocument>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    resident: values?.resident?.id,
    title: values?.title,
    category: values?.category || DocumentCategory. MEDICAL_DOCUMENT,
  }),
  validationSchema: yup.object().shape({
    resident: yup.string().required(' '),
    title: yup.string().required(' '),
    category: yup.string().required(' '),
  }),
};
