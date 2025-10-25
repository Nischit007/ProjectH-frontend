import { type ITask } from '@/interfaces';
import { exportToExcel, getResidentNameWithTitle } from '@/utils';

export const exportTaskToExcel = (incident: ITask[]) => {
  const workSheet = incident?.map((i) => {
    return {
      Resident: i?.resident ? getResidentNameWithTitle(i.resident) : 'N/A',
      Room: i?.resident?.room || 'N/A',
      Tilte: i?.title || 'N/A',
      Description: i?.description || 'N/A',
      Status: i?.status || 'N/A',
      Time: i?.time,
      'Assigned to': i?.assigned_to || 'N/A',
    };
  });

  exportToExcel('task', workSheet);
};
