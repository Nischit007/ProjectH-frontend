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
    name: 'Neurological',
    key: Chart.NEUROLOGICAL,
    icon: AppIcon.NEUROLOGICAL,
  },
  {
    name: 'Abbey Pain Scale',
    key: Chart.ABBEY,
    icon: AppIcon.ABBEY_PAIN,
  },
  {
    name: 'Fluid Balance',
    key: Chart.FLUID_BALANCE,
    icon: AppIcon.WOUND_CHART,
  },
  {
    name: 'Fluid Intake',
    key: Chart.FLUID_INTAKE,
    icon: AppIcon.WOUND_CHART,
  },
  {
    name: 'Food and Fluids',
    key: Chart.FOOD_FLUIDS,
    icon: AppIcon.WOUND_CHART,
  },
].sort((a, b) => a.name.localeCompare(b.name));

export default Charts;
