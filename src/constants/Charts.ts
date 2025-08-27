import { AppIcon, Chart } from '@/interfaces';

const Charts: {
  name: string;
  key: Chart;
  icon: AppIcon;
}[] = [
  {
    name: 'Bowel Chart',
    key: Chart.BOWEL,
    icon: AppIcon.BOWEL_CHART,
  },
  {
    name: 'Vital Sign',
    key: Chart.VITAL_SIGN,
    icon: AppIcon.VITAL_SIGN,
  },
  {
    name: 'Wound Chart',
    key: Chart.WOUND,
    icon: AppIcon.WOUND_CHART,
  },
  {
    name: 'Neurological Chart',
    key: Chart.NEUROLOGICAL,
    icon: AppIcon.NEUROLOGICAL,
  },
  {
    name: 'Abbey Pain Scale',
    key: Chart.ABBEY,
    icon: AppIcon.WOUND_CHART,
  },
  {
    name: 'Fluid Balance Chart',
    key: Chart.FLUID_BALANCE,
    icon: AppIcon.WOUND_CHART,
  },

];

export default Charts;
