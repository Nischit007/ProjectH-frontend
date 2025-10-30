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
  const [tempViewMode, setViewMode] = useState(isViewMode);
  const [open, setOpen] = useState(defaultOpen || false);
  const { editHandler, getDetailsHander, details, detailsState } = useFormApi();
  const [query, setQuery] = useSearchParams();
  const activeForm = query.get(SearchParams.ACTIVE_TAB) as FormType;
  const [selectedForm, setSelectedForm] = useState<FormType | undefined>(
    undefined
  );
  const contentRef = useRef<HTMLDivElement>(null);
  const printFn = useReactToPrint({
    contentRef,
    bodyClass: 'p-8',
  });
  const Component = FormRender(selectedForm, tempViewMode || false).component;
  const form = FormRender(selectedForm, tempViewMode || false).formik;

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
          typeof onEditSuccess === 'function' && onEditSuccess();
          onCloseModal();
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
    if (form_id && tempViewMode) {
      return selectedForm && `${FormTypeLabel[selectedForm] || ''} Details`;
    }
    if (form_id) {
      return selectedForm && `Edit ${FormTypeLabel[selectedForm] || ''}`;
    }
    return selectedForm && `Create ${FormTypeLabel[selectedForm] || ''}`;
  })();

  return (
    <>
      {!(tempViewMode || form_id) && (
        <div className="border-layout-border flex items-center gap-2 rounded-md border bg-gray-100 p-1">
          <MyTag
            styles={{
              minWidth: 200,
            }}
            value={selectedForm || null}
            onChange={(e: any) => setSelectedForm(e)}
            options={Forms?.map((e) => ({
              label: e?.name,
              value: e?.key,
            }))}
            placeholder="Search assessment"
          />
          <MyButton
            disabled={!selectedForm}
            onClick={() => selectedForm && setOpen(true)}
            name="Create"
            size="middle"
            color="primary"
          />
        </div>
      )}
      {(open || tempViewMode || form_id) && (
        <MyModal
          stepConroller={tempViewMode ? stepController : undefined}
          width={799}
          className="bg-gray-50"
          onCancel={onCloseModal}
          title={Title}
          headerRightChildren={
            tempViewMode ? (
              <div className="flex items-center gap-2">
                <MyButton
                  iconType={AppIcon.EDIT}
                  variant="outlined"
                  size="middle"
                  onClick={() => setViewMode(false)}
                />
                <MyButton
                  iconType={AppIcon.PRINT}
                  variant="outlined"
                  size="middle"
                  onClick={() => printFn()}
                />
              </div>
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
                    {!tempViewMode && (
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
