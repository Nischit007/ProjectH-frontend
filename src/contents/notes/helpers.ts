import { NoteCategory, type INote } from '@/interfaces';
import * as yup from 'yup';

export const NoteFormik = {
  initialValues: (values?: Partial<INote>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    resident_id: values?.resident?.id,
    title: values?.title,
    category: values?.category || NoteCategory.CLINICAL,
    note: values?.note,
  }),
  validationSchema: yup.object().shape({
    resident_id: yup.string().required(' '),
    category: yup.string().required(' '),
    note: yup.string().required(' '),
  }),
};
