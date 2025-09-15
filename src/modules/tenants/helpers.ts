import * as yup from 'yup';

import { type ITenant } from '@/interfaces';

export const TenantFormik = {
  initialValues: (values?: Partial<ITenant>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    tenant_name: values?.tenant_name,
    tenant_email: values?.tenant_email,
    tenant_key: values?.tenant_key,
    tenant_website: values?.tenant_website,
    tenant_logo: values?.tenant_logo,
    tenant_contact: values?.tenant_contact,
    tenant_documents: values?.tenant_documents,
    user_full_name: values?.user_full_name,
    username: values?.username,
    user_contact: values?.user_contact,
    user_email: values?.user_email,
    user_photo: values?.user_photo,
  }),
  validationSchema: yup.object().shape({
    tenant_name: yup.string().required(' '),
    tenant_email: yup.string().email().required(' '),
    user_full_name: yup.string().required(' '),
    username: yup.string().required(' '),
    user_contact: yup.string().required(' '),
    user_email: yup.string().email(),
  }),
};
