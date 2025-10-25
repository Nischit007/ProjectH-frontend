import type { ChartGeneric, IFluidIntake } from '@/interfaces';
import { dateFormatter, exportToExcel } from '@/utils/helpers';

export const exportFluidIntakeToExcel = (
  charts: ChartGeneric<IFluidIntake>[],
  fileModule = 'Fluid-intake'
) => {
  const worksheetData = charts.map((record) => {
    const targetAmount = record?.data?.amount;
    const totalIntake = (() => {
      return record?.data?.fluid_intake_record?.reduce((pre, curr) => {
        return pre + curr?.amount;
      }, 0);
    })();
    const status = (() => {
      const intakePercentage = (totalIntake / targetAmount) * 100;
      if (intakePercentage >= 110) {
        return {
          label: 'Overhydration',
        };
      } else if (intakePercentage >= 90) {
        return {
          label: 'Normal',
        };
      } else {
        return {
          label: 'Underhydration',
        };
      }
    })();
    return {
      Date: record?.date
        ? dateFormatter(record.date, {
            showTime: true,
          })
        : 'N/A',
      Type: record?.data?.type == 'target' ? 'Target' : 'Restriction',
      Amount: record?.data?.amount ? `${record?.data?.amount}ml` : 'N/A',
      Status: status,
      'Staff Name': record?.user?.full_name || 'N/A',
      'Staff Designation': record?.user?.designation || 'N/A', // Pulling designation out separately
    };
  });

  exportToExcel(fileModule, worksheetData);
};
