import { PainLevelDecorder } from '@/contents/chart/woundChart/helpers';
import type { IWoundRecord } from '@/interfaces';
import { dateFormatter, exportToExcel } from '@/utils/helpers';
import { WoundRecordStatusLabels } from '@/utils/labelMappings';

export const exportWoundRecordsToExcel = (
  records: IWoundRecord[],
  fileModule = 'WoundRecords'
) => {
  const worksheetData = records.map((record) => ({
    Date: record?.date
      ? dateFormatter(record.date, {
          showTime: true,
        })
      : 'N/A',

    'Length (mm)':
      record?.size?.length !== undefined && record.size.length !== null
        ? `${record.size.length}mm`
        : 'N/A',

    'Width (mm)':
      record?.size?.width !== undefined && record.size.width !== null
        ? `${record.size.width}mm`
        : 'N/A',

    'Depth (mm)':
      record?.size?.depth !== undefined && record.size.depth !== null
        ? `${record.size.depth}mm`
        : 'N/A',

    'Pain Level': PainLevelDecorder(record?.pain_level) || 'N/A',

    Status: WoundRecordStatusLabels[record?.status] || 'N/A',

    'Conducted By': record?.user?.full_name || 'N/A',

    'Next Review': record?.follow_up?.next_visit
      ? dateFormatter(record.follow_up.next_visit)
      : 'N/A',
  }));

  exportToExcel(fileModule, worksheetData);
};
