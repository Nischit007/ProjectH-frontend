import { useEffect, useState } from 'react';
import SortableList, { SortableItem } from 'react-easy-sort';

import { MyButton } from '@/components';
import { Charts } from '@/constants';
import { AppIcon, AsyncState, Chart, type IResident } from '@/interfaces';
import { getIconsHandler } from '@/utils';
import { useResidentPreferenceApi } from '@/apiHooks';

import EditAbbeyPain from '@/contents/chart/abbeyPainChart/EditAbbeyPain';
import EditBowelRecord from '@/contents/chart/bowelChart/EditBowelRecord';
import EditFluidBalance from '@/contents/chart/fluidBalanceChart/EditFluidBalance';
import EditFluidIntakeChart from '@/contents/chart/fluidIntakeChart/EditFluidIntakeChart';
import EditFoodFluid from '@/contents/chart/foodFluidChart/EditFoodFluid';
import EditNeurological from '@/contents/chart/neurologicalChart/EditNeurological';
import EditVitalSigns from '@/contents/chart/vitalSignsChart/EditVitalSigns';
import { EditWoundChart } from '@/contents/chart/woundChart/modals';

export default function ChartSection({ resident }: { resident: IResident }) {
  const { editQuickChartHandler, quickChartState, quickCharts } =
    useResidentPreferenceApi();
  const [selectedChart, setCharts] = useState<Chart[]>([]);
  const [isEditMode, setEditMode] = useState(false);
  const [shouldHitApi, setHitApi] = useState(false);
  const maxCount = 6;
  const remainingCharts = Charts?.filter(
    (e) => !selectedChart?.some((_e) => e?.key == _e)
  );
  const [openedChart, setOpenedChart] = useState<Chart>();

  const OpenedChartComponent = (chart: Chart) => {
    switch (chart) {
      case Chart.ABBEY:
        return (
          <EditAbbeyPain
            skipListApi
            query={{
              resident_id: resident?.id,
            }}
            onClose={() => setOpenedChart(undefined)}
          />
        );
      case Chart.BOWEL:
        return (
          <EditBowelRecord
            skipListApi
            query={{
              resident_id: resident?.id,
            }}
            onClose={() => setOpenedChart(undefined)}
          />
        );
      case Chart.FLUID_BALANCE:
        return (
          <EditFluidBalance
            skipListApi
            query={{
              resident_id: resident?.id,
            }}
            onClose={() => setOpenedChart(undefined)}
          />
        );
      case Chart.FLUID_INTAKE:
        return (
          <EditFluidIntakeChart
            skipListApi
            query={{
              resident_id: resident?.id,
            }}
            onClose={() => setOpenedChart(undefined)}
          />
        );
      case Chart.FOOD_FLUIDS:
        return (
          <EditFoodFluid
            skipListApi
            query={{
              resident_id: resident?.id,
            }}
            onClose={() => setOpenedChart(undefined)}
          />
        );
      case Chart.NEUROLOGICAL:
        return (
          <EditNeurological
            skipListApi
            query={{
              resident_id: resident?.id,
            }}
            onClose={() => setOpenedChart(undefined)}
          />
        );
      case Chart.VITAL_SIGN:
        return (
          <EditVitalSigns
            skipListApi
            query={{
              resident_id: resident?.id,
            }}
            onClose={() => setOpenedChart(undefined)}
          />
        );
      case Chart.WOUND:
        return (
          <EditWoundChart
            skipListApi
            query={{
              resident_id: resident?.id,
            }}
            onClose={() => setOpenedChart(undefined)}
          />
        );
    }
  };

  const isLimitReached = selectedChart?.length >= maxCount;

  const editHandler = (type: Chart) => {
    setCharts((e) => {
      if (e?.some((_e) => _e == type)) {
        return e?.filter((_e) => _e !== type);
      } else {
        return [...e, type];
      }
    });
  };

  useEffect(() => {
    if (isEditMode) {
      setHitApi(true);
    }
    if (!isEditMode && shouldHitApi) {
      editQuickChartHandler({
        id: quickCharts?.id,
        charts: selectedChart,
      });
    }
  }, [isEditMode, shouldHitApi]);

  useEffect(() => {
    if (quickChartState === AsyncState.LOADING) return;
    if (!quickCharts?.charts?.length) {
      setCharts([Chart.ABBEY, Chart.WOUND, Chart.FOOD_FLUIDS]);
    } else {
      setCharts(quickCharts?.charts);
    }
  }, [quickCharts, quickChartState]);

  const isLoading = quickChartState === AsyncState.LOADING;

  return (
    <div className="min-h-[200px] overflow-hidden rounded-md bg-white">
      <div className="border-layout-border flex h-[50px] items-center justify-between border-b p-3">
        <span className="text-sm font-medium">Charts</span>
        <div className="flex items-center gap-2">
          {!isLoading && isEditMode ? (
            <MyButton
              name="Save"
              onClick={() => setEditMode(false)}
              size="small"
              color="primary"
              iconType={AppIcon.SAVE}
            />
          ) : (
            <MyButton
              name="Edit"
              onClick={() => setEditMode(true)}
              variant="filled"
              size="small"
              iconType={AppIcon.EDIT}
            />
          )}
        </div>
      </div>
      {openedChart && OpenedChartComponent(openedChart)}
      {isLoading ? (
        <div className="text-text-secondary mt-2 text-center text-sm">
          Loading...
        </div>
      ) : (
        <SortableList
          onSortEnd={(oldIndex, newIndex) => {
            const newChart = [...selectedChart];
            const [movedItem] = newChart.splice(oldIndex, 1);
            newChart.splice(newIndex, 0, movedItem);
            setCharts(newChart);
          }}
          allowDrag={isEditMode}
          className="grid grid-cols-3 gap-3 p-3"
        >
          {/* selected sections */}
          {selectedChart.map((e, key) => (
            <SortableItem key={key}>
              <div>
                <CardDetails
                  className={`${isEditMode ? 'cursor-grab' : ''}`}
                  isEditMode={isEditMode}
                  onEditHandler={editHandler}
                  isSelected
                  key={key}
                  type={e}
                  onClick={() => setOpenedChart(e)}
                />
              </div>
            </SortableItem>
          ))}
        </SortableList>
      )}

      {/* other remaining sections */}
      {isEditMode && (
        <div className="m-3 flex flex-col gap-2 rounded-xl bg-gray-100 p-3">
          <p className="text-text-secondary text-center text-sm">
            {isLimitReached ? (
              <span className="text-red-400">
                Chart limit reached — maximum of 6 allowed.
              </span>
            ) : (
              'Click Add to insert a new chart here.'
            )}
          </p>
          <div className="grid grid-cols-3 gap-3">
            {remainingCharts?.map((e, key) => {
              return (
                <CardDetails
                  isEditMode={isEditMode && !isLimitReached}
                  onEditHandler={editHandler}
                  isSelected={false}
                  key={key}
                  type={e?.key}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

const CardDetails = ({
  type,
  isSelected,
  isEditMode,
  onEditHandler,
  className,
  onClick,
}: {
  type: Chart;
  isSelected: boolean;
  isEditMode: boolean;
  onEditHandler: (type: Chart) => void;
  className?: string;
  onClick?: () => void;
}) => {
  const details = Charts.find((c) => c?.key == type);
  const Icon = getIconsHandler(details?.icon);
  const CloseIcon = getIconsHandler(AppIcon.CLOSE);
  const AddIcon = getIconsHandler(AppIcon.ADD);
  return (
    <div
      onClick={() => {
        if (isEditMode) return;
        typeof onClick == 'function' && onClick();
      }}
      className={`border-layout-border hover:bg-brand-blue/10 ${!isEditMode ? 'cursor-pointer' : ''} relative flex min-h-[80px] w-full flex-col items-center justify-center gap-2 rounded-md border bg-white p-2 text-center ${className}`}
    >
      <Icon />
      <span className="text-xs">{details?.name}</span>
      {isEditMode && (
        <div
          onClick={() => onEditHandler(type)}
          className="absolute top-1 right-2 cursor-pointer"
        >
          {isSelected ? (
            <div className="rounded-full bg-red-500 text-sm">
              <CloseIcon />
            </div>
          ) : (
            <div className="rounded-full bg-blue-500 text-sm text-white">
              <AddIcon />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
