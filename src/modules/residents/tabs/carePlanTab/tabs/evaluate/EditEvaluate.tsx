import { useState } from 'react';
import { Form, Formik } from 'formik';

import { FormSubmitButton, MyButton, MyInput, MyModal } from '@/components';
import { AppIcon } from '@/interfaces';
import { CareplanEvaluateFormik } from './helpers';

export default function EditEvaluate() {
  const [open, setOpen] = useState(false);

  const onSubmit = () => {};
  return (
    <>
      <MyButton
        iconType={AppIcon.ADD}
        size="middle"
        color="primary"
        onClick={() => setOpen(true)}
        name="New Evaluate"
      />
      {open && (
        <MyModal onCancel={() => setOpen(false)} title="Add Evaluation">
          <Formik
            onSubmit={onSubmit}
            initialValues={CareplanEvaluateFormik.initialValues()}
            validationSchema={CareplanEvaluateFormik.validationSchema}
          >
            <Form className="flex flex-col gap-4">
              <MyInput
                inputSize="middle"
                isRequired
                name="date"
                placeholder="Select Date"
                label="Evaluation Date"
                inputType="date"
              />

              <MyInput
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
          </Formik>
        </MyModal>
      )}
    </>
  );
}
