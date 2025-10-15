import type { IResident } from '@/interfaces';

export interface GroupDataByResident<T> {
  resident: Partial<IResident>;
  data: T[];
}

export const groupDataByResident = <T extends { resident: Partial<IResident> }>(
  data: T[]
): GroupDataByResident<any>[] => {
  return data?.reduce<GroupDataByResident<T>[]>((acc, curr) => {
    const existing = acc?.find((e) => e?.resident?.id == curr?.resident?.id);
    if (existing) {
      existing.data.push(curr);
    } else {
      acc.push({
        resident: curr?.resident,
        data: [curr],
      });
    }
    return acc;
  }, []);
};
