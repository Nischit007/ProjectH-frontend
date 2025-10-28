import { useEffect } from 'react';

import { Formik, Form } from 'formik';
import { useNavigate, useParams, type Params } from 'react-router';

import { PageLinks } from '@/constants';
import { convertFilterToListQuery, decodeResidentOptions } from '@/utils';
import { AsyncState, DocumentCategory } from '@/interfaces';
import { FormSubmitButton, MyInput, MyModal } from '@/components';

import { useDocumentApi, useOptionApi } from '@/apiHooks';
import { DocumentFormik } from '../helpers';
import { useFilterContext } from '@/hooks';

export default function EditDocumentPage() {
  const navigate = useNavigate();
  const {
    resident: { list: residents },
  } = useOptionApi();
  const {
    editHandler,
    getDetailsHander,
    getListHander,
    details,
    detailsState,
  } = useDocumentApi();
  const { filter } = useFilterContext();

  const { id } = useParams<Params>();
  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        navigate(PageLinks.DOCUMENT.LIST);
        getListHander(convertFilterToListQuery(filter));
      },
      onError: async () => {},
    });
  };

  useEffect(() => {
    if (!id) return;
    getDetailsHander(id);
  }, [id]);
  const onClose = () => {
    navigate(PageLinks.DOCUMENT.LIST);
  };
  return (
    <MyModal onCancel={onClose} title={`${id ? 'Edit' : 'New'}  Document`}>
      <Formik
        enableReinitialize
        onSubmit={onSubmit}
        validationSchema={DocumentFormik.validationSchema}
        initialValues={DocumentFormik.initialValues(id ? details : {})}
      >
        {id && detailsState == AsyncState.LOADING ? (
          <span className="text-center text-sm">Loading...</span>
        ) : (
          <Form className="flex flex-col gap-4">
            <MyInput
              isRequired
              placeholder="Select resident"
              label="Resident"
              name="resident_id"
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
                  value: DocumentCategory.MEDICAL,
                },
                {
                  label: 'Clinical Document',
                  value: DocumentCategory.CLINICAL,
                },
              ]}
              placeholder="Select category"
              label="Category"
              name="category"
            />

            <MyInput
              name="file_name"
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
        )}
      </Formik>
    </MyModal>
  );
}
