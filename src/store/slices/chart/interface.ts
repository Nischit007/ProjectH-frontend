import type {
  AsyncState,
  Chart,
  ChartGeneric,
  IAbbey,
  IBowel,
  IFluidBalance,
  IFluidIntake,
  IFoodFluid,
  IVitalSign,
  IWound,
  IWoundRecord,
  NeurologicalChart,
} from '@/interfaces';

export interface State {
  listState: AsyncState;
  detailsState: AsyncState;
  list: {
    [Chart.ABBEY]: ChartGeneric<IAbbey>[];
    [Chart.BOWEL]: ChartGeneric<IBowel>[];
    [Chart.FLUID_BALANCE]: ChartGeneric<IFluidBalance>[];
    [Chart.FLUID_INTAKE]: ChartGeneric<IFluidIntake>[];
    [Chart.FOOD_FLUIDS]: ChartGeneric<IFoodFluid>[];
    [Chart.NEUROLOGICAL]: ChartGeneric<NeurologicalChart>[];
    [Chart.VITAL_SIGN]: ChartGeneric<IVitalSign>[];
    [Chart.WOUND]: IWound[];
    [Chart.WOUND_RECORD]: IWoundRecord[];
  };
  details:
    | ChartGeneric<IAbbey>
    | ChartGeneric<IBowel>
    | ChartGeneric<IFluidBalance>
    | ChartGeneric<IFluidIntake>
    | ChartGeneric<IFoodFluid>
    | ChartGeneric<NeurologicalChart>
    | ChartGeneric<IVitalSign>
    | IWound
    | IWoundRecord;
}
