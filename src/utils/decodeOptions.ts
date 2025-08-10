import type { IResident, ISelectOption } from '@/interfaces';

export const decodeResidentOptions = (
  options: IResident[]
): ISelectOption[] => {
  return options?.map((e) => ({
    label: e?.full_name,
    value: e?.id,
  }));
};
