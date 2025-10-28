import { useEffect, useState } from 'react';
import { Form, Formik } from 'formik';

import { FormSubmitButton, MyButton, MyInput, MyModal } from '@/components';
import { AppIcon, AsyncState, type IResident } from '@/interfaces';
import { useCarePlanEvaluatationApi } from '@/apiHooks';

import { CareplanEvaluateFormik } from './helpers';

export default function EditEvaluate({
  resident,
  edit_id,
  onClose,
}: {
  resident: IResident;
  edit_id?: string;
  onClose?: () => void;
}) {
  const [open, setOpen] = useState(edit_id || false);
  const {
    details,
    detailsState,
    editHandler,
    getDetailsHander,
    getListHander,
  } = useCarePlanEvaluatationApi();
  const onSubmit = async (values: any) => {
    await editHandler(
      {
        resident_id: resident?.id,
        ...values,
      },
      {
        async onSuccess() {
          await getListHander(resident?.id);
          onCloseHandler();
        },
      }
    );
  };

  useEffect(() => {
    if (!edit_id) return;
    getDetailsHander(edit_id);
  }, [edit_id]);

  const onCloseHandler = () => {
    setOpen(false);
    typeof onClose == 'function' && onClose();
  };
  return (
    <>
      {!edit_id && (
        <MyButton
          iconType={AppIcon.ADD}
          size="middle"
          color="primary"
          onClick={() => setOpen(true)}
          name="New Evaluate"
        />
      )}
      {open && (
        <MyModal
          onCancel={() => setOpen(false)}
          title={`${edit_id ? 'Edit' : 'Add'} Evaluation`}
        >
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={CareplanEvaluateFormik.initialValues(
              edit_id && details ? details : {}
            )}
            validationSchema={CareplanEvaluateFormik.validationSchema}
          >
            {edit_id && detailsState === AsyncState.LOADING ? (
              <span className="text-center text-sm text-gray-500">
                Loading...
              </span>
            ) : (
              <Form className="flex flex-col gap-4">
                <MyInput
                  inputSize="middle"
                  isRequired
                  name="date"
                  placeholder="Select Date"
                  label="Evaluation Date"
                  inputType="date"
                  maxDate={new Date()}
                />

                <MyInput
                  minDate={new Date()}
                  inputSize="middle"
                  isRequired
                  name="next_evaluation_due"
                  placeholder="Select Date"
                  label="Next Evaluation Due"
                  inputType="date"
                />
                <MyInput
                  isRequired
                  inputType="text-area"
                  placeholder="Note"
                  name="note"
                  label="Note"
                />
                <FormSubmitButton
                  discardButton={{
                    onClick: () => setOpen(false),
                  }}
                />
              </Form>
            )}
          </Formik>
        </MyModal>
      )}
    </>
  );
}
