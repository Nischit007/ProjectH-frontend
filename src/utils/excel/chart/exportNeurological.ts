import type { ChartGeneric, NeurologicalChart } from '@/interfaces';
import { dateFormatter, exportToExcel } from '@/utils/helpers';
import {
  BehaviorLabels,
  DeliriumIndicatorsLabels,
  EyeReactionLabel,
  SpeechLabels,
  StrengthLabel,
} from '@/utils/labelMappings';

export const exportNeurologicalChartToExcel = (
  charts: ChartGeneric<NeurologicalChart>[],
  fileModule = 'NeurologicalChart'
) => {
  const worksheetData = charts.map((record) => ({
    Date: record?.date
      ? dateFormatter(record.date, {
          showTime: true,
        })
      : 'N/A',

    'Eye Opening (GCS)': record?.data?.eye_opening || 'N/A',

    'Verbal Response (GCS)': record?.data?.verbal_response || 'N/A',

    'Motor Response (GCS)': record?.data?.motor_response || 'N/A',

    'Right Eye Size': record?.data?.right_eye_size
      ? `${record.data.right_eye_size}mm`
      : 'N/A',

    'Left Eye Size': record?.data?.left_eye_size
      ? `${record.data.left_eye_size}mm`
      : 'N/A',

    'Right Eye Reaction':
      EyeReactionLabel[record?.data?.right_eye_reaction] || 'N/A',

    'Left Eye Reaction':
      EyeReactionLabel[record?.data?.left_eye_reaction] || 'N/A',

    'Right Arm Strength': StrengthLabel[record?.data?.right_arm] || 'N/A',

    'Left Arm Strength': StrengthLabel[record?.data?.left_arm] || 'N/A',

    'Right Leg Strength': StrengthLabel[record?.data?.right_leg] || 'N/A',

    'Left Leg Strength': StrengthLabel[record?.data?.left_leg] || 'N/A',

    Speech: SpeechLabels[record?.data?.speech] || 'N/A',

    Behavior: BehaviorLabels[record?.data?.behavior] || 'N/A',

    'Delirium Indicators':
      DeliriumIndicatorsLabels[record?.data?.delirium_indicators] || 'N/A',

    'Additional Comments': record?.data?.notes || 'N/A', // Using the raw text

    'Staff Name': record?.user?.full_name || 'N/A',

    'Staff Designation': record?.user?.designation || 'N/A',
  }));

  exportToExcel(fileModule, worksheetData);
};
