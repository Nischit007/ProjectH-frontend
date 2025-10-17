import { useEffect, useMemo, useState } from 'react';
import {
  DateFormatter,
  MoreOptionMenu,
  MyTable,
  ReportLoader,
  ReportResidentDetails,
} from '@/components';
import {
  AsyncState,
  Chart,
  type ChartGeneric,
  type IFluidBalance,
  type ITableColumns,
  type ListQuery,
} from '@/interfaces';
import { useChartApi } from '@/apiHooks';
import { groupDataByResident } from '@/utils';

import EditFluidBalance from './EditFluidBalance';
import { getDayNightFluilds } from './helpers';

export default function FluidBalanceChart({
  query,
  groupByResident,
  hideCreateOption,
}: {
  query: ListQuery;
  groupByResident?: boolean;
  hideCreateOption?: boolean;
}) {
  const [isEdit, setEdit] = useState('');

  const { getListHander, listState, list } = useChartApi();
  const data = list[Chart.FLUID_BALANCE] || [];

  const groupedData = useMemo(() => {
    return groupDataByResident(data as ChartGeneric<IFluidBalance>[]);
  }, [list]);

  useEffect(() => {
    getListHander(Chart.FLUID_BALANCE, query);
  }, [query]);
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
    <div
      className={`${groupByResident ? '' : 'rounded-md bg-white p-4'} flex flex-col gap-2`}
    >
      {!hideCreateOption && (
        <div className="flex items-center justify-end">
          <EditFluidBalance query={query} />
        </div>
      )}

      {groupByResident ? (
        <>
          <ReportLoader list={data} loadingState={listState} />
          <div className="flex flex-col gap-4">
            {groupedData?.map((e, key) => {
              return (
                <div
                  className="flex flex-col gap-2 rounded-md bg-white p-4"
                  key={key}
                >
                  <ReportResidentDetails resident={e?.resident} />
                  <div className="w-full overflow-x-scroll">
                    <MyTable
                      isLoading={listState == AsyncState.LOADING}
                      data={e?.data || []}
                      columns={TableColum}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="overflow-x-scroll">
          <MyTable
            data={data}
            isLoading={listState == AsyncState.LOADING}
            columns={TableColum}
          />
        </div>
      )}
      {isEdit && (
        <EditFluidBalance
          onClose={() => setEdit('')}
          edit_id={isEdit}
          query={query}
        />
      )}
    </div>
  );
}
