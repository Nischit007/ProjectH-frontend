import { useState } from 'react';
import SortableList, { SortableItem } from 'react-easy-sort';

import { MyButton } from '@/components';
import { Charts } from '@/constants';
import { AppIcon, Chart } from '@/interfaces';
import { getIconsHandler } from '@/utils';

export default function ChartSection() {
  const [selectedChart, setCharts] = useState<Chart[]>([
    Chart.ABBEY,
    Chart.BOWEL,
    Chart.FLUID_BALANCE,
    Chart.FLUID_INTAKE,
  ]);
  const [isEditMode, setEditMode] = useState(false);
  const maxCount = 6;
  const remainingCharts = Charts?.filter(
    (e) => !selectedChart?.some((_e) => e?.key == _e)
  );

  const isLimitReached = selectedChart?.length == maxCount;

  const editHandler = (type: Chart) => {
    setCharts((e) => {
      if (e?.some((_e) => _e == type)) {
        return e?.filter((_e) => _e !== type);
      } else {
        return [...e, type];
      }
    });
  };

  return (
    <div className="overflow-hidden rounded-md bg-white">
      <div className="border-layout-border flex h-[50px] items-center justify-between border-b p-3">
        <span className="text-sm font-medium">Charts</span>
        <div className="flex items-center gap-2">
          {isEditMode ? (
            <MyButton
              name="Done"
              onClick={() => setEditMode(false)}
              size="small"
              color="primary"
              iconType={AppIcon.SUCCESS}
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
      <SortableList
        onSortEnd={(oldIndex, newIndex) => {
          setCharts((e) => {
            const temp = [...e];
            const [movedItem] = temp.splice(oldIndex, 1);
            temp.splice(newIndex, 0, movedItem);
            return temp;
          });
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
              />
            </div>
          </SortableItem>
        ))}
      </SortableList>

      {/* other remaining sections */}
      {isEditMode && (
        <div className="m-3 flex flex-col gap-2 rounded-xl bg-gray-100 p-3">
          <p className="text-text-secondary text-center text-sm">
            {isLimitReached ? (
              <span className="text-red-400">
                Chart limit reached — maximum of 8 allowed.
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
}: {
  type: Chart;
  isSelected: boolean;
  isEditMode: boolean;
  onEditHandler: (type: Chart) => void;
  className?: string;
}) => {
  const details = Charts.find((c) => c?.key == type);
  const Icon = getIconsHandler(details?.icon);
  const CloseIcon = getIconsHandler(AppIcon.CLOSE);
  const AddIcon = getIconsHandler(AppIcon.ADD);

  return (
    <div
      className={`border-layout-border relative flex min-h-[80px] w-full flex-col items-center justify-center gap-2 rounded-md border bg-white p-2 text-center ${className}`}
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
