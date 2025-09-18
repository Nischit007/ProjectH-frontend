import { useEffect } from 'react';

import { Formik, Form } from 'formik';
import { useNavigate, useParams, type Params } from 'react-router';

import { FormSubmitButton, MyInput, MyLoader, MyModal } from '@/components';
import { PageLinks } from '@/constants';
import { decodeResidentOptions, getNoteCategoryOptions } from '@/utils';
import { AsyncState } from '@/interfaces';
import { useNoteApi } from '@/apiHooks';

import { useAppDispatch, useAppSelector } from '@/hooks';
import { NoteActions } from '@/store';
import useOptionApi from '@/apiHooks/useOptionApi';

import { NoteFormik } from '../helpers';

export default function EditNotePage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { resident } = useOptionApi();
  const { list } = useAppSelector((state) => state?.note);
  const onClose = () => {
    navigate(PageLinks.NOTE.LIST);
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
        },
      });
    } else {
      await createHandler(values, {
        onSuccess: async (res) => {
          dispatch(NoteActions.setList([...(list || []), res?.data]));
          onClose();
        },
      });
    }
  };

  useEffect(() => {
    if (!isEdit) return;
    getDetailsHander(id);
  }, [isEdit, id]);

  return (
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
  );
}
