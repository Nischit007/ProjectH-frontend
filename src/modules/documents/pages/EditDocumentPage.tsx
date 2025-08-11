import { Formik,Form } from 'formik';
import { useNavigate } from 'react-router';

import { FormSubmitButton, MyInput, MyModal } from '@/components';
import { PageLinks } from '@/constants';
import { decodeResidentOptions } from '@/utils';
import { residents } from '@/utils/mock/residentData';
import { DocumentCategory } from '@/interfaces';
import { DocumentFormik } from '../helpers';

export default function EditDocumentPage() {
  const navigate = useNavigate();
  const onSubmit = () => {};
  const onClose = () => {
    navigate(PageLinks.DOCUMENT.LIST);
  };
  return (
    <MyModal onCancel={onClose} title="Add Document">
       <Formik
              onSubmit={onSubmit}
              validationSchema={DocumentFormik.validationSchema}
              initialValues={DocumentFormik.initialValues()}
            >
                <Form className="flex flex-col gap-4">
                <MyInput
                  isRequired
                  placeholder="Select resident"
                  label="Resident"
                  name="resident"
                  options={decodeResidentOptions(residents)}
                  inputType="select"
                />
                <MyInput
                  isRequired
                  placeholder="Enter title"
                  label="Title"
                  name="title"
                />
                
                  <MyInput
                    inputType="select"
                    isRequired
                    options={[
                      {
                        label: 'Medical Document',
                        value: DocumentCategory.MEDICAL_DOCUMENT,
                      },
                      {
                        label: 'Clinical Document',
                        value: DocumentCategory.CLINICAL_DOCUMENT,
                      },
                    ]}
                    placeholder="Select category"
                    label="Category"
                    name="category"
                  />
                  
                <MyInput
                  name="documents"
                  label="Upload Documents"
                  inputType="upload"
                  multiple
                  accept=".png,.jpg,.pdf,.doc"
                  maxCount={3}
                  buttonText="Upload Files"
                  />

                <FormSubmitButton
                  discardButton={{
                    onClick: onClose,
                  }}
                />
              </Form>
            </Formik>
    </MyModal>
  );
}

