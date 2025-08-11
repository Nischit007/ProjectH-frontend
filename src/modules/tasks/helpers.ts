import * as yup from 'yup';

import {
  ActiveFrequency,
  Role,
  TaskOccurance,
  TaskPriority,
  type ITask,
} from '@/interfaces';

export const TaskFormik = {
  initialValues: (values?: Partial<ITask>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    resident: values?.resident?.id,
    title: values?.title,
    description: values?.description,
    priority: values?.priority || TaskPriority.HIGH,
    assigned_to: values?.assigned_to || Role.NURSE,
    task_occurance: values?.task_occurance || TaskOccurance.DAY,
    active_frequency: values?.active_frequency || ActiveFrequency.ONCE,
    start_date: values?.start_date,
    end_date: values?.end_date,
    start_time: values?.start_date,
    end_time: values?.end_date,
  }),
  validationSchema: yup.object().shape({
    resident: yup.string().required(' '),
    title: yup.string().required(' '),
    description: yup.string().required(' '),
    priority: yup.string().required(' '),
    assigned_to: yup.string().required(' '),
    task_occurance: yup.string().required(' '),
    active_frequency: yup.string().required(' '),
    start_date: yup.string().required(' '),
    end_date: yup.string().required(' '),
    start_time: yup.string().required(' '),
    end_time: yup.string().required(' '),
  }),
};
