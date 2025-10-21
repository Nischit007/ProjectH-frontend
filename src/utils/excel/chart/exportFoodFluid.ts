import type { ChartGeneric, IFoodFluid } from '@/interfaces';
import { dateFormatter, exportToExcel } from '@/utils/helpers';

export const exportFoodFluidToExcel = (
  charts: ChartGeneric<IFoodFluid>[],
  fileModule = 'Fluid-fluid'
) => {
  const worksheetData = charts.map((record) => {
    return {
      Date: record?.date
        ? dateFormatter(record.date, {
            showTime: true,
          })
        : 'N/A',
      Breakfast:
        record?.data?.breakfast?.map((e) => `${e?.item}-${e?.amount}ml`) ||
        'N/A',
      'Morning Tea':
        record?.data?.morning_tea?.map((e) => `${e?.item}-${e?.amount}ml`) ||
        'N/A',
      Lunch:
        record?.data?.lunch?.map((e) => `${e?.item}-${e?.amount}ml`) || 'N/A',
      'Afternoon Tea':
        record?.data?.afternoon_tea?.map((e) => `${e?.item}-${e?.amount}ml`) ||
        'N/A',
      Dinner:
        record?.data?.dinner?.map((e) => `${e?.item}-${e?.amount}ml`) || 'N/A',
      Supper:
        record?.data?.supper?.map((e) => `${e?.item}-${e?.amount}ml`) || 'N/A',
      'Staff Name': record?.user?.full_name || 'N/A',
      'Staff Designation': record?.user?.designation || 'N/A', // Pulling designation out separately
    };
  });

  exportToExcel(fileModule, worksheetData);
};
