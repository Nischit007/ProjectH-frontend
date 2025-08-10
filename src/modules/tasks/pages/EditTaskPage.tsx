import { Formik, Form } from 'formik';
import { useNavigate } from 'react-router';

import { FormSubmitButton, MyInput, MyModal } from '@/components';
import { PageLinks } from '@/constants';

import { TaskFormik } from '../helpers';
import { decodeResidentOptions } from '@/utils';
import { residents } from '@/utils/mock/residentData';
import {
  ActiveFrequency,
  Role,
  TaskOccurance,
  TaskPriority,
} from '@/interfaces';

export default function EditTaskPage() {
  const navigate = useNavigate();
  const onSubmit = () => {};
  const onClose = () => {
    navigate(PageLinks.TASK.LIST);
  };
  return (
    <MyModal onCancel={onClose} title="Add Task">
      <Formik
        onSubmit={onSubmit}
        validationSchema={TaskFormik.validationSchema}
        initialValues={TaskFormik.initialValues()}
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
                  label: 'Nurse',
                  value: Role.NURSE,
                },
                {
                  label: 'Staff',
                  value: Role.STAFF,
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
          <div className="flex items-center gap-4">
            <MyInput
              inputType="date"
              isRequired
              label="Start Date"
              name="start_date"
            />
            <MyInput
              inputType="date"
              isRequired
              label="End Date"
              name="end_date"
            />
          </div>

          <MyInput
            inputType="select"
            isRequired
            placeholder="Select active days"
            options={[
              {
                label: 'Once',
                value: ActiveFrequency.ONCE,
              },
              {
                label: 'More than once daily',
                value: ActiveFrequency.MORE_THAN_ONCE,
              },
            ]}
            label="Active Days"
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
