import { NoteCategory, type INote } from '@/interfaces';
import * as yup from 'yup';



export const NoteFormik = {
  initialValues: (values?: Partial<INote>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    resident: values?.resident?.id,
    title: values?.title,
    category: values?.category || NoteCategory.CLINICAL,
    description: values?.description,
  }),
  validationSchema: yup.object().shape({
    resident: yup.string().required(' '),
    title: yup.string().required(' '),
    category: yup.string().required(' '),
    description: yup.string().required(' '),
  }),
};
