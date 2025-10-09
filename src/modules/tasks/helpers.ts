import * as yup from 'yup';

import {
  TaskActiveFrequency,
  TaskOccurance,
  TaskPriority,
  type ITask,
} from '@/interfaces';

export const TaskFormik = {
  initialValues: (values?: Partial<ITask>) => ({
    ...(values?.id ? { id: values?.id } : {}),
    resident_id: values?.resident?.id,
    title: values?.title,
    description: values?.description,
    priority: values?.priority || TaskPriority.HIGH,
    assigned_to: values?.assigned_to,
    task_occurance: values?.task_occurance || TaskOccurance.DAY,
    active_frequency: values?.active_frequency || TaskActiveFrequency.ONCE,
    start_date: values?.start_date,
    end_date: values?.end_date,
    start_time: values?.start_date,
    end_time: values?.end_date,
    day: values?.days || [],
    repeat_hour: values?.repeat_hour,
    repeat_min: values?.repeat_min,
  }),
  validationSchema: yup.object().shape({
    resident_id: yup.string().required(' '),
    title: yup.string().required(' '),
    description: yup.string().required(' '),
    priority: yup.string().required(' '),
    assigned_to: yup.string().required(' '),
    task_occurance: yup.string().required(' '),
    active_frequency: yup.string().required(' '),
    start_date: yup.string().required(' '),
    end_date: yup.string(),
    start_time: yup.string().required(' '),
    end_time: yup.string().required(' '),
  }),
};
