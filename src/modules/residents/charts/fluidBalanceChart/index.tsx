import { useEffect, useState } from 'react';
import { DateFormatter, MoreOptionMenu, MyTable } from '@/components';
import {
  AsyncState,
  Chart,
  type ChartGeneric,
  type IFluidBalance,
  type IResident,
  type ITableColumns,
} from '@/interfaces';
import { useChartApi } from '@/apiHooks';
import EditFluidBalance from './EditFluidBalance';
import { getDayNightFluilds } from './helpers';

export default function FluidBalanceChart({
  resident,
}: {
  resident: IResident;
}) {
  const [isEdit, setEdit] = useState('');

  const { getListHander, listState, list } = useChartApi();

  useEffect(() => {
    getListHander(Chart.FLUID_BALANCE, resident?.id);
  }, []);
  const TableColum: ITableColumns<ChartGeneric<IFluidBalance>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },
    {
      title: 'Day',
      render: (value, record) => {
        const { dayFluid: dayIntake } = getDayNightFluilds(
          record?.data?.fluid_intake
        );
        const { dayFluid: dayOutput } = getDayNightFluilds(
          record?.data?.fluid_output
        );

        return (
          <div className="flex flex-col text-xs">
            <span className="text-text-secondary">
              Total Intake: {dayIntake || 0} ml
            </span>
            <span className="text-text-secondary">
              Total Output: {dayOutput || 0} ml
            </span>
            <span className="font-medium">
              Balance: {dayIntake - dayOutput} ml
            </span>
          </div>
        );
      },
    },
    {
      title: 'Night',
      render: (value, record) => {
        const { nightFluid: nightIntake } = getDayNightFluilds(
          record?.data?.fluid_intake
        );
        const { nightFluid: nightOutput } = getDayNightFluilds(
          record?.data?.fluid_output
        );
        return (
          <div className="flex flex-col text-xs">
            <span className="text-text-secondary">
              Total Intake: {nightIntake} ml
            </span>
            <span className="text-text-secondary">
              Total Output: {nightOutput} ml
            </span>
            <span className="font-medium">
              Balance: {nightIntake - nightOutput} ml
            </span>
          </div>
        );
      },
    },

    {
      title: 'Actions',
      render: (value, record) => {
        return (
          <div className="flex items-center gap-2">
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {
                    setEdit(record?.id);
                  },
                },
                {
                  label: 'Archive',
                  onClick: () => {},
                },
              ]}
            />
          </div>
        );
      },
    },
  ];

  return (
    <div className="h-full rounded-md bg-white p-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-end">
          <EditFluidBalance resident={resident} />
        </div>
        <div className="overflow-x-scroll">
          <MyTable
            data={list[Chart.FLUID_BALANCE] || []}
            isLoading={listState == AsyncState.LOADING}
            columns={TableColum}
          />
        </div>
      </div>
      {isEdit && (
        <EditFluidBalance
          onClose={() => setEdit('')}
          edit_id={isEdit}
          resident={resident}
        />
      )}
    </div>
  );
}
