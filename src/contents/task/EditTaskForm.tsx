import { useState } from 'react';

import { Formik, Form } from 'formik';

import { FormSubmitButton, MyButton, MyInput, MyModal } from '@/components';
import { TaskAssignedToLabels, decodeResidentOptions, getDay } from '@/utils';
import {
  AppIcon,
  TaskAssignedTo,
  TaskActiveFrequency,
  TaskOccurance,
  TaskPriority,
} from '@/interfaces';
import { useOptionApi, useTaskApi } from '@/apiHooks';

import { TaskFormik } from './helpers';

export default function EditTaskPage({
  editId,
  onSuccessHandler,
  onCloseHandler,
}: {
  editId?: string;
  onCloseHandler?: () => void;
  onSuccessHandler?: () => void;
}) {
  const [isOpen, setOpen] = useState(editId || false);
  const {
    resident: { list: residentOptions },
  } = useOptionApi();
  const { editHandler } = useTaskApi();
  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        onClose();
        typeof onSuccessHandler === 'function' && onSuccessHandler();
      },
      onError: async () => {},
    });
  };
  const onClose = () => {
    setOpen(false);
    typeof onCloseHandler == 'function' && onCloseHandler();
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
        <MyModal onCancel={onClose} title="Add Task">
          <Formik
            onSubmit={onSubmit}
            validationSchema={TaskFormik.validationSchema}
            initialValues={TaskFormik.initialValues()}
          >
            {({ values }) => (
              <Form className="flex flex-col gap-4">
                <MyInput
                  isRequired
                  placeholder="Select resident"
                  label="Resident"
                  name="resident_id"
                  options={decodeResidentOptions(residentOptions)}
                  inputType="select"
                />
                <MyInput
                  isRequired
                  placeholder="Task title"
                  label="Title"
                  name="title"
                />
                <MyInput
                  inputType="text-area"
                  isRequired
                  placeholder="Enter description"
                  label="Description"
                  name="description"
                />
                <div className="flex w-full items-start gap-4">
                  <MyInput
                    inputType="select"
                    isRequired
                    options={[
                      {
                        label: 'High',
                        value: TaskPriority.HIGH,
                      },
                      {
                        label: 'Medium',
                        value: TaskPriority.MEDIUM,
                      },
                      {
                        label: 'Low',
                        value: TaskPriority.LOW,
                      },
                    ]}
                    placeholder="Select priority"
                    label="Priority"
                    name="priority"
                  />
                  <MyInput
                    inputType="select"
                    isRequired
                    options={[
                      {
                        label:
                          TaskAssignedToLabels[TaskAssignedTo.CLINICAL_MANAGER],
                        value: TaskAssignedTo.CLINICAL_MANAGER,
                      },
                      {
                        label: TaskAssignedToLabels[TaskAssignedTo.CARE_STAFF],
                        value: TaskAssignedTo.CARE_STAFF,
                      },
                      {
                        label: TaskAssignedToLabels[TaskAssignedTo.DOCTOR],
                        value: TaskAssignedTo.DOCTOR,
                      },
                      {
                        label:
                          TaskAssignedToLabels[TaskAssignedTo.REGISTERED_NURSE],
                        value: TaskAssignedTo.REGISTERED_NURSE,
                      },
                    ]}
                    placeholder="Select role"
                    label="Assigned To"
                    name="assigned_to"
                  />
                </div>

                <MyInput
                  inputType="select"
                  isRequired
                  placeholder="Task occurance"
                  label="How often does this task occur?"
                  name="task_occurance"
                  options={[
                    {
                      label: 'To be done once',
                      value: TaskOccurance.ONCE,
                    },
                    {
                      label: 'Repeated everyday',
                      value: TaskOccurance.EVERYDAY,
                    },
                    {
                      label: 'Repeated once a week',
                      value: TaskOccurance.WEEK,
                    },
                    {
                      label: 'Repeated once a fortnight',
                      value: TaskOccurance.FORTNIGHT,
                    },
                    {
                      label: 'Repeated once a month',
                      value: TaskOccurance.MONTH,
                    },
                    {
                      label: 'Repeated once a quarter',
                      value: TaskOccurance.QUARTER,
                    },
                    {
                      label: 'Repeated once a year',
                      value: TaskOccurance.YEAR,
                    },
                    {
                      label: 'Repeated every weekday',
                      value: TaskOccurance.DAY,
                    },
                    {
                      label: 'Multiple time a week',
                      value: TaskOccurance.MULTIPLE,
                    },
                  ]}
                />
                {values?.task_occurance == TaskOccurance?.MULTIPLE && (
                  <MyInput
                    inputType="select"
                    isRequired
                    label="Day"
                    name="day"
                    options={getDay()}
                  />
                )}
                <div className="flex items-center gap-4">
                  <MyInput
                    inputType="date"
                    isRequired
                    label="Start Date"
                    name="start_date"
                  />
                  {values?.task_occurance !== TaskOccurance?.ONCE && (
                    <MyInput
                      inputType="date"
                      isRequired
                      label="End Date"
                      name="end_date"
                    />
                  )}
                </div>

                <MyInput
                  inputType="select"
                  isRequired
                  placeholder="Select active days"
                  options={[
                    {
                      label: 'Once',
                      value: TaskActiveFrequency.ONCE,
                    },
                    {
                      label: 'More than once',
                      value: TaskActiveFrequency.MORE_THAN_ONCE,
                    },
                  ]}
                  label="Occurrences per day"
                  name="active_frequency"
                />
                <div className="flex items-start gap-4">
                  <MyInput
                    inputType="time"
                    isRequired
                    label="Start Time"
                    name="start_time"
                  />
                  <MyInput
                    inputType="time"
                    isRequired
                    label="End Time"
                    name="end_time"
                  />
                </div>
                {values?.active_frequency ==
                  TaskActiveFrequency.MORE_THAN_ONCE && (
                  <div className="flex flex-col gap-2">
                    <span className="text-sm">Repeat every:</span>
                    <div className="grid grid-cols-2 gap-4">
                      <MyInput
                        inputType="number"
                        isRequired
                        name="repeat_hour"
                        addonAfter="Hour"
                      />
                      <MyInput
                        inputType="number"
                        isRequired
                        name="repeat_min"
                        addonAfter="Minute"
                      />
                    </div>
                  </div>
                )}

                <FormSubmitButton
                  discardButton={{
                    onClick: onClose,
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
