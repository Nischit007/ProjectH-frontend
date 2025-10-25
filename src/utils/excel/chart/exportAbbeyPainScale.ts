import type { ChartGeneric, IAbbey } from '@/interfaces';
import { dateFormatter, exportToExcel } from '@/utils/helpers';
import { AbbeyTypeLabels } from '@/utils/labelMappings';

export const exportAbbeyPainScaleToExcel = (
  charts: ChartGeneric<IAbbey>[],
  fileModule = 'AbbeyPainScale'
) => {
  const worksheetData = charts.map((record) => ({
    Date: record?.date
      ? dateFormatter(record.date, {
          hideDate: true,
        })
      : 'N/A',

    Vocalisation: record?.data?.vocalisation || 'N/A',

    'Facial Expression': record?.data?.facial_expression || 'N/A',

    'Body Language Change': record?.data?.body_language_change || 'N/A',

    'Behavioural Change': record?.data?.behavioural_change || 'N/A',

    'Physiological Change': record?.data?.physiological_change || 'N/A',

    'Physical Change': record?.data?.physical_change || 'N/A',

    'Type of pain': record?.data?.type_of_pain
      ? AbbeyTypeLabels[record.data.type_of_pain]
      : 'N/A',

    'Action Taken':
      record?.data?.action_taken?.length > 0
        ? record.data.action_taken.join(', ')
        : 'N/A',

    'Additional Comments': record?.data?.notes || 'N/A',

    'Staff Name': record?.user?.full_name || 'N/A',

    'Staff Designation': record?.user?.designation || 'N/A',
  }));
  exportToExcel(fileModule, worksheetData);
};
