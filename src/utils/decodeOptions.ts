import {
  Colors,
  Day,
  NoteCategory,
  ResidentStatusEnum,
  TaskStatus,
  UserDesignation,
  type Floor,
  type IResident,
  type ISelectOption,
} from '@/interfaces';

import { getResidentNameWithTitle, TaskColors } from './helpers';
import { NoteCategoryLabels, UserDesignationLabels } from './labelMappings';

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
      label: 'Overdue',
      value: TaskStatus.OVERDUE,
      color: TaskColors[TaskStatus.OVERDUE],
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

export const getDay = (): ISelectOption[] => {
  return [
    { label: 'Sunday', value: Day.SUNDAY },
    { label: 'Monday', value: Day.MONDAY },
    { label: 'Tuesday', value: Day.TUESDAY },
    { label: 'Wednesday', value: Day.WEDNESDAY },
    { label: 'Thursday', value: Day.THURSDAY },
    { label: 'Friday', value: Day.FRIDAY },
    { label: 'Saturday', value: Day.SATURDAY },
  ];
};

export const getNoteCategoryOptions = (): ISelectOption[] => {
  return [
    {
      label: NoteCategoryLabels[NoteCategory.CLINICAL],
      value: NoteCategory.CLINICAL,
      color: Colors.BLUE,
    },
    {
      label: NoteCategoryLabels[NoteCategory.MEDICAL],
      value: NoteCategory.MEDICAL,
      color: Colors.AMBER,
    },
    {
      label: NoteCategoryLabels[NoteCategory.PSYCHOLOGICAL],
      value: NoteCategory.PSYCHOLOGICAL,
      color: Colors.CYAN,
    },
  ];
};

export const getDesignationOptions = () => {
  return [
    {
      label: UserDesignationLabels[UserDesignation.CLINICAL_MANAGER],
      value: UserDesignation.CLINICAL_MANAGER,
    },
    {
      label: UserDesignationLabels[UserDesignation.CARE_STAFF],
      value: UserDesignation.CARE_STAFF,
    },
    {
      label: UserDesignationLabels[UserDesignation.DOCTOR],
      value: UserDesignation.DOCTOR,
    },
    {
      label: UserDesignationLabels[UserDesignation.REGISTERED_NURSE],
      value: UserDesignation.REGISTERED_NURSE,
    },
  ];
};

export const decodeFloorOptions = (option: Floor[]): ISelectOption[] => {
  return option?.map((e) => {
    return {
      value: e?.id,
      label: e?.name,
    };
  });
};

export const decodeResidentOptions = (option: IResident[]): ISelectOption[] => {
  return option?.map((e) => {
    return {
      value: e?.id,
      label: getResidentNameWithTitle(e),
    };
  });
};
