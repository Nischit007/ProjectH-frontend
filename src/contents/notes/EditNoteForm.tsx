import { useState } from 'react';

import { Formik, Form } from 'formik';

import { FormSubmitButton, MyButton, MyInput, MyModal } from '@/components';
import { decodeResidentOptions, getNoteCategoryOptions } from '@/utils';
import { AppIcon, type IResident } from '@/interfaces';
import { useNoteApi } from '@/apiHooks';

import { useOptionApi } from '@/apiHooks';

import { NoteFormik } from './helpers';

export default function EditNoteForm({
  editId,
  onSuccessHandler,
  onCloseHandler,
  residentDetails,
}: {
  editId?: string;
  residentDetails?: Partial<IResident>;
  onCloseHandler?: () => void;
  onSuccessHandler?: () => void;
}) {
  const [isOpen, setOpen] = useState(editId || false);
  const {
    resident: { list: residentOptions },
  } = useOptionApi();
  const onClose = () => {
    setOpen(false);
    typeof onCloseHandler == 'function' && onCloseHandler();
  };
  const { editHandler } = useNoteApi();

  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        onClose();
        typeof onSuccessHandler === 'function' && onSuccessHandler();
      },
    });
  };

  return (
    <>
      {!editId && (
        <MyButton
          onClick={() => setOpen(true)}
          iconType={AppIcon.ADD}
          name="Create"
          color="primary"
          size="middle"
        />
      )}
      {isOpen && (
        <MyModal autoContentHeight onCancel={onClose} title={'Add Note'}>
          <Formik
            onSubmit={onSubmit}
            validationSchema={NoteFormik.validationSchema}
            initialValues={NoteFormik.initialValues(
              residentDetails
                ? {
                    resident: {
                      id: residentDetails?.id,
                    },
                  }
                : {}
            )}
          >
            <Form className="flex flex-col gap-4">
              {!residentDetails?.id && (
                <MyInput
                  isRequired
                  placeholder="Select resident"
                  label="Resident"
                  name="resident_id"
                  options={decodeResidentOptions(residentOptions)}
                  inputType="select"
                />
              )}
              <MyInput
                inputType="select"
                isRequired
                options={getNoteCategoryOptions()}
                placeholder="Select category"
                label="Category"
                name="category"
              />

              <MyInput
                inputType="text-editor"
                isRequired
                placeholder="Enter note"
                label="Note"
                name="note"
              />

              <FormSubmitButton
                discardButton={{
                  onClick: onClose,
                }}
              />
            </Form>
          </Formik>
        </MyModal>
      )}
    </>
  );
}
