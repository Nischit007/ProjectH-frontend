import { useEffect, useState } from 'react';

import { Formik, Form } from 'formik';
import { useParams, type Params } from 'react-router';

import {
  FormSubmitButton,
  MyButton,
  MyInput,
  MyLoader,
  MyModal,
} from '@/components';
import { decodeResidentOptions, getNoteCategoryOptions } from '@/utils';
import { AppIcon, AsyncState } from '@/interfaces';
import { useNoteApi } from '@/apiHooks';

import { useOptionApi } from '@/apiHooks';

import { NoteFormik } from './helpers';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { NoteActions } from '@/store';

export default function EditNoteForm({
  editId,
  onSuccessHandler,
  onCloseHandler,
}: {
  editId?: string;
  onCloseHandler?: () => void;
  onSuccessHandler?: () => void;
}) {
  const [isOpen, setOpen] = useState(editId || false);
  const dispatch = useAppDispatch();
  const { list } = useAppSelector((state) => state?.note);
  const { resident } = useOptionApi();
  const onClose = () => {
    setOpen(false);
    typeof onCloseHandler == 'function' && onCloseHandler();
  };
  const { id } = useParams<Params>();
  const isEdit = !!id;
  const {
    createHandler,
    getDetailsHander,
    details,
    editHandler,
    detailsState,
  } = useNoteApi();

  const onSubmit = async (values: any) => {
    if (isEdit) {
      await editHandler(id, values, {
        onSuccess: async () => {
          onClose();
          typeof onSuccessHandler === 'function' && onSuccessHandler();
        },
      });
    } else {
      await createHandler(values, {
        onSuccess: async (res) => {
          onClose();
          dispatch(NoteActions.setList([...(list || []), res?.data]));
          typeof onSuccessHandler === 'function' && onSuccessHandler();
        },
      });
    }
  };

  useEffect(() => {
    if (!isEdit) return;
    getDetailsHander(id);
  }, [isEdit, id]);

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
        <MyModal onCancel={onClose} title={isEdit ? 'Edit Note' : 'Add Note'}>
          <Formik
            onSubmit={onSubmit}
            validationSchema={NoteFormik.validationSchema}
            initialValues={NoteFormik.initialValues(isEdit ? details : {})}
          >
            <Form className="flex flex-col gap-4">
              {isEdit && detailsState === AsyncState.LOADING && <MyLoader />}

              <MyInput
                isRequired
                placeholder="Select resident"
                label="Resident"
                name="resident_id"
                options={decodeResidentOptions(resident?.list)}
                inputType="select"
              />
              <MyInput
                inputType="select"
                isRequired
                options={getNoteCategoryOptions()}
                placeholder="Select category"
                label="Category"
                name="category"
              />

              <MyInput
                inputType="text-area"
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
