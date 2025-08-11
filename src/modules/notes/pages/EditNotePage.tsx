import { Formik,Form } from 'formik';
import { useNavigate } from 'react-router';

import { FormSubmitButton, MyInput, MyModal } from '@/components';
import { PageLinks } from '@/constants';
import { decodeResidentOptions } from '@/utils';
import { residents } from '@/utils/mock/residentData';
import { NoteCategory } from '@/interfaces';
import { NoteFormik } from '../helpers';


export default function EditNotePage() {
  const navigate = useNavigate();
  const onSubmit = () => {};
  const onClose = () => {
    navigate(PageLinks.NOTE.LIST);
  };
  return (
    <MyModal onCancel={onClose} title="Add Note">
       <Formik
              onSubmit={onSubmit}
              validationSchema={NoteFormik.validationSchema}
              initialValues={NoteFormik.initialValues()}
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
                        label: 'Clinical Note',
                        value: NoteCategory.CLINICAL,
                      },
                      {
                        label: 'Medical Note',
                        value: NoteCategory.MEDICAL,
                      },
                      {
                        label: 'Psychological Note',
                        value: NoteCategory.PSYCHOLOGICAL,
                      },
                    ]}
                    placeholder="Select category"
                    label="Category"
                    name="category"
                  />
                  
                <MyInput
                  inputType="text-area"
                  isRequired
                  placeholder="Enter description"
                  label="Description"
                  name="description"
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

