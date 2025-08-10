import {
  Colors,
  ResidentStatusEnum,
  type IResident,
  type ISelectOption,
} from '@/interfaces';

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
