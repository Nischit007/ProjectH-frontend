import type { IResident } from '@/interfaces';
import { dateFormatter, exportToExcel } from '@/utils';

export const exportResidentsToExcel = (residents: IResident[]) => {
  const workSheet = residents?.map((u) => {
    return {
      Name: u?.full_name || 'N/A',
      Contact: u?.contact || 'N/A',
      Admission: dateFormatter(u.admission_date) || 'N/A',
      Groups: u?.groups?.join(', ') || 'N/A',
      Status: u?.status || 'N/A',
    };
  });
  exportToExcel('resident', workSheet);
};
