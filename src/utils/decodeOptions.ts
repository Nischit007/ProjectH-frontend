import {
  Colors,
  ResidentStatusEnum,
  TaskStatus,
  type IResident,
  type ISelectOption,
} from '@/interfaces';

import { TaskColors } from './helpers';

export const decodeResidentOptions = (
  options: IResident[]
): ISelectOption[] => {
  return options?.map((e) => ({
    label: e?.full_name,
    value: e?.id,
  }));
};

export const getResidentStatusOptions = (): ISelectOption[] => {
  return [
    {
      label: 'Active',
      value: ResidentStatusEnum.ACTIVE,
      color: Colors.GREEN,
    },
    {
      label: 'Deseased',
      value: ResidentStatusEnum.DECEASED,
      color: Colors.AMBER,
    },
    {
      label: 'Discharged',
      value: ResidentStatusEnum.DISCHARGED,
      color: Colors.ORANGE,
    },
    {
      label: 'Hospital',
      value: ResidentStatusEnum.HOSPITAL,
      color: Colors.PINK,
    },
    {
      label: 'Social Leave',
      value: ResidentStatusEnum.SOCIAL_LEAVE,
      color: Colors.RED,
    },
  ];
};

export const getTaskStatusOptions = (): ISelectOption[] => {
  return [
    {
      label: 'InProgress',
      value: TaskStatus.INPROGRESS,
      color: TaskColors[TaskStatus.INPROGRESS],
    },
    {
      label: 'Upcoming',
      value: TaskStatus.UPCOMING,
      color: TaskColors[TaskStatus.UPCOMING],
    },
    {
      label: 'Overdew',
      value: TaskStatus.OVERDEW,
      color: TaskColors[TaskStatus.OVERDEW],
    },
  ];
};

export const getUserTitle = (): ISelectOption[] => {
  return [
    {
      label: 'Mr.',
      value: 'Mr.',
    },
    {
      label: 'Mrs.',
      value: 'Mrs.',
    },
    {
      label: 'Ms.',
      value: 'Ms.',
    },
    {
      label: 'Miss',
      value: 'Miss.',
    },

    {
      label: 'Dr.',
      value: 'Dr.',
    },
    {
      label: 'Prof.',
      value: 'Prof.',
    },
    {
      label: 'Capt.',
      value: 'Capt.',
    },
    {
      label: 'Rev.',
      value: 'Rev.',
    },
    {
      label: 'Hon.',
      value: 'Hon.',
    },
  ];
};

export const getLanguages = (): ISelectOption[] => {
  return [
    {
      label: 'Mandarin',
      value: 'Mandarin',
    },
    {
      label: 'Arabic',
      value: 'Arabic',
    },
    {
      label: 'Cantonese',
      value: 'Cantonese',
    },
    {
      label: 'Vietnamese',
      value: 'Vietnamese',
    },
    {
      label: 'Italian',
      value: 'Italian',
    },
    {
      label: 'Greek',
      value: 'Greek',
    },
    {
      label: 'Hindi',
      value: 'Hindi',
    },
    {
      label: 'Spanish',
      value: 'Spanish',
    },
    {
      label: 'Punjabi',
      value: 'Punjabi',
    },
    {
      label: 'Tagalog',
      value: 'Tagalog',
    },
  ];
};
