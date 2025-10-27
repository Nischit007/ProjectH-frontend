import { useEffect, useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Formik, Form } from 'formik';
import {
  AppIcon,
  AsyncState,
  FormStatus,
  FormType,
  SearchParams,
  type IResident,
  type StepController,
} from '@/interfaces';
import { Forms } from '@/constants';
import { FormTypeLabel } from '@/utils';
import { FormSubmitButton, MyButton, MyModal, MyTag } from '@/components';
import { useFormApi } from '@/apiHooks';

import { FormRender } from './helpers';
import { ResidentDetails } from './components';
import { useSearchParams } from 'react-router';

interface Props {
  stepController?: StepController;
  type?: FormType;
  onClose?: () => void;
  form_id?: string;
  resident?: Partial<IResident>;
  isViewMode?: boolean;
  onEditSuccess?: () => void;
  defaultOpen?: boolean;
}

export default function EditForm({
  form_id,
  resident,
  isViewMode,
  onClose,
  stepController,
  type,
  onEditSuccess,
  defaultOpen,
}: Props) {
  const [open, setOpen] = useState(defaultOpen || false);
  const { editHandler, getDetailsHander, details, detailsState } = useFormApi();
  const [query, setQuery] = useSearchParams();
  const activeForm = query.get(SearchParams.ACTIVE_TAB) as FormType;
  const [selectedForm, setSelectedForm] = useState<FormType>(
    FormType.ORAL_HEALTH_ASSESSMENT_TOOL
  );
  const contentRef = useRef<HTMLDivElement>(null);
  const printFn = useReactToPrint({
    contentRef,
    bodyClass: 'p-8',
  });
  const Component = FormRender(selectedForm, isViewMode || false).component;
  const form = FormRender(selectedForm, isViewMode || false).formik;

  const onCloseModal = () => {
    typeof onClose == 'function' && onClose();
    setOpen(false);
    query.delete(SearchParams.ACTIVE_TAB);
    setQuery(query);
  };
  const onSubmit = async (values: any) => {
    await editHandler(
      {
        ...(form_id ? { id: form_id } : {}),
        resident_id: resident?.id,
        form_type: selectedForm,
        status:
          values?.status === FormStatus.INPROGRESS
            ? FormStatus.INPROGRESS
            : FormStatus.COMPLETED,
        ...values,
      },
      {
        onSuccess: async () => {
          onCloseModal();
          typeof onEditSuccess === 'function' && onEditSuccess();
        },
      }
    );
  };

  useEffect(() => {
    if (!form_id) return;
    getDetailsHander(form_id);
  }, [form_id]);
  useEffect(() => {
    if (activeForm) {
      setOpen(true);
      setSelectedForm(activeForm || FormType.ORAL_HEALTH_ASSESSMENT_TOOL);
    } else {
      setSelectedForm(type || FormType.ORAL_HEALTH_ASSESSMENT_TOOL);
    }
  }, [type, activeForm]);

  useEffect(() => {
    if (!form_id || !details) return;
    setSelectedForm(details?.form_type);
  }, [form_id, details]);

  const Title = (() => {
    if (form_id && isViewMode) {
      return `${FormTypeLabel[selectedForm] || ''} Details`;
    }
    if (form_id) {
      return `Edit ${FormTypeLabel[selectedForm] || ''}`;
    }
    return `Create ${FormTypeLabel[selectedForm] || ''}`;
  })();

  return (
    <>
      {!(isViewMode || form_id) && (
        <div className="border-layout-border flex items-center gap-2 rounded-md border bg-gray-100 p-1">
          <MyTag
            styles={{
              minWidth: 200,
            }}
            value={selectedForm}
            onChange={(e: any) => setSelectedForm(e)}
            options={Forms?.map((e) => ({
              label: e?.name,
              value: e?.key,
            }))}
          />
          <MyButton
            onClick={() => setOpen(true)}
            name="Create"
            size="middle"
            color="primary"
          />
        </div>
      )}
      {(open || isViewMode || form_id) && (
        <MyModal
          stepConroller={isViewMode ? stepController : undefined}
          width={799}
          className="bg-gray-50"
          onCancel={onCloseModal}
          title={Title}
          headerRightChildren={
            isViewMode ? (
              <>
                <MyButton
                  iconType={AppIcon.PRINT}
                  variant="outlined"
                  size="middle"
                  onClick={() => printFn()}
                />
              </>
            ) : (
              <></>
            )
          }
        >
          <div ref={contentRef}>
            <Formik
              enableReinitialize
              validationSchema={form?.validationSchema}
              initialValues={
                form?.initialValues((form_id ? details : {}) as any) || {}
              }
              onSubmit={onSubmit}
            >
              {({ setFieldValue, submitForm }) => {
                if (detailsState === AsyncState.LOADING) {
                  return (
                    <div className="text-text-secondary text-center text-sm">
                      Loading
                    </div>
                  );
                }

                return (
                  <Form className="flex flex-col gap-2">
                    {resident && <ResidentDetails resident={resident} />}
                    {Component}
                    {!isViewMode && (
                      <FormSubmitButton
                        discardButton={{
                          label: 'Save in Progress',
                          onClick: async () => {
                            await setFieldValue(
                              'status',
                              FormStatus.INPROGRESS
                            );
                            await submitForm();
                          },
                        }}
                        submitButton={{
                          label: 'Completed',
                        }}
                      />
                    )}
                  </Form>
                );
              }}
            </Formik>
          </div>
        </MyModal>
      )}
    </>
  );
}
