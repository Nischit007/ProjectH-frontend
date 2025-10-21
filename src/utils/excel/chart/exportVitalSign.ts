import type { ChartGeneric, IVitalSign } from '@/interfaces';
import { dateFormatter, exportToExcel } from '@/utils/helpers';
import {
  ConsciousStateLabel,
  OxygenTherapyLabels,
} from '@/utils/labelMappings';

export const exportVitalSignsToExcel = (
  charts: ChartGeneric<IVitalSign>[],
  fileModule = 'VitalSigns'
) => {
  const worksheetData = charts.map((record) => ({
    Date: record?.date
      ? dateFormatter(record.date, {
          showTime: true,
        })
      : 'N/A',

    Temperature: record?.data?.temperature
      ? `${record.data.temperature} °C`
      : 'N/A',

    'Heart Rate': record?.data?.heart_rate
      ? `${record.data.heart_rate} bpm`
      : 'N/A',

    'Respiratory Rate': record?.data?.respiratory_rate
      ? `${record.data.respiratory_rate} bpm`
      : 'N/A',

    'Blood Pressure (Systolic)': record?.data?.blood_pressure?.systolic
      ? `${record.data.blood_pressure.systolic} mmHg`
      : 'N/A',

    'Blood Pressure (Diastolic)': record?.data?.blood_pressure?.diastolic
      ? `${record.data.blood_pressure.diastolic} mmHg`
      : 'N/A',

    'O₂ Saturation': record?.data?.o2_saturation
      ? `${record.data.o2_saturation}%`
      : 'N/A',

    'Oxygen Therapy':
      OxygenTherapyLabels[record?.data?.oxygen_therapy] || 'N/A',

    'O₂ Flow Rate': record?.data?.o2_flow_rate
      ? `${record.data.o2_flow_rate}L/min`
      : 'N/A',

    Weight: record?.data?.weight ? `${record.data.weight}kg` : 'N/A',

    BGL: record?.data?.bgl ? `${record.data.bgl}mmol/l` : 'N/A',

    'Conscious State':
      ConsciousStateLabel[record?.data?.conscious_state] || 'N/A',

    'Additional Comments': record?.data?.notes || 'N/A', // Using the raw text

    'Staff Name': record?.user?.full_name || 'N/A',

    'Staff Designation': record?.user?.designation || 'N/A',
  }));

  exportToExcel(fileModule, worksheetData);
};
