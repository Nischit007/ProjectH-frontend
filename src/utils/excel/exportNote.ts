import { type INote } from '@/interfaces';
import {
  dateFormatter,
  exportToExcel,
  getResidentNameWithTitle,
  NoteCategoryLabels,
} from '@/utils';

export const exportNoteToExcel = (notes: INote[]) => {
  const workSheet = notes?.map((i) => {
    return {
      Resident: i?.resident ? getResidentNameWithTitle(i.resident) : 'N/A',
      Room: i?.resident?.room || 'N/A',
      Note: i?.note || 'N/A',
      'Flagged Description': i?.flagged?.description || 'N/A',
      Category: i?.category ? NoteCategoryLabels[i?.category] : 'N/A',
      'Created by': i?.user?.full_name || 'N/A',
      Date: i?.date ? dateFormatter(i.date, { showTime: true }) : 'N/A',
    };
  });

  exportToExcel('note', workSheet);
};
