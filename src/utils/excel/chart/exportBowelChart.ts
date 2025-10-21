import type { ChartGeneric, IBowel } from '@/interfaces';
import { dateFormatter, exportToExcel } from '@/utils/helpers';
import {
  BowelColorLabels,
  BowelContinenceStatusLabels,
  BowelOdourLabels,
  BowelQuantityLabels,
  BowelTypeLabels,
  BowelUrgencyLabels,
} from '@/utils/labelMappings';

export const exportBowelChartToExcel = (
  charts: ChartGeneric<IBowel>[],
  fileModule = 'BowelChart'
) => {
  const worksheetData = charts.map((record) => ({
    Date: record?.date
      ? dateFormatter(record.date, {
          showTime: true,
        })
      : 'N/A',

    'Continence Status':
      BowelContinenceStatusLabels[record?.data?.continence_status] || 'N/A',

    'Type of Bowel Movement':
      record?.data?.type || record?.data?.classification
        ? `${BowelTypeLabels[record?.data?.type] || 'N/A'} - ${
            record?.data?.classification || 'N/A'
          }` // Combines Type and Classification
        : 'N/A',

    Quantity: BowelQuantityLabels[record?.data?.quantity] || 'N/A',

    Colour: BowelColorLabels[record?.data?.color] || 'N/A',

    Odour: BowelOdourLabels[record?.data?.odour] || 'N/A',

    Urgency: BowelUrgencyLabels[record?.data?.urgency] || 'N/A',

    'Additional Comments': record?.data?.notes || 'N/A', // Using the raw text instead of <ExpandableText />

    'Staff Name': record?.user?.full_name || 'N/A',

    'Staff Designation': record?.user?.designation || 'N/A', // Pulling designation out separately
  }));

  exportToExcel(fileModule, worksheetData);
};
