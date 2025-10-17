import { useEffect, useMemo, useState } from 'react';

import { useChartApi } from '@/apiHooks';
import { FoodFluidAmountLabels, groupDataByResident } from '@/utils';
import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyTable,
  ReportLoader,
  ReportResidentDetails,
} from '@/components';
import {
  AsyncState,
  Chart,
  type ChartGeneric,
  type IFoodFluid,
  type ITableColumns,
  type ListQuery,
} from '@/interfaces';

import EditFoodFluid from './EditFoodFluid';

export default function FoodFluidChart({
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

  const data = list[Chart.FOOD_FLUIDS] || [];

  const groupedData = useMemo(() => {
    return groupDataByResident(data as ChartGeneric<IFoodFluid>[]);
  }, [list]);

  useEffect(() => {
    getListHander(Chart.FOOD_FLUIDS, query);
  }, [query]);

  const LabelFormatter = ({ items }: { items: IFoodFluid['breakfast'] }) => {
    return (
      <div className="flex max-w-[250px] flex-wrap gap-1">
        {items?.map((e, key) => {
          return (
            <span
              className="text-text-secondary rounded-sm bg-gray-100 px-2 py-1 text-xs"
              key={key}
            >
              {e?.item} ({FoodFluidAmountLabels[e?.amount]})
            </span>
          );
        })}
      </div>
    );
  };
  const TableColum: ITableColumns<ChartGeneric<IFoodFluid>>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },

    {
      title: 'Breakfast',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.breakfast} />;
      },
    },

    {
      title: 'Morning Tea',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.morning_tea} />;
      },
    },

    {
      title: 'Lunch',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.lunch} />;
      },
    },

    {
      title: 'Afternoon Tea',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.afternoon_tea} />;
      },
    },

    {
      title: 'Dinner',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.dinner} />;
      },
    },

    {
      title: 'Supper',
      render: (value, record) => {
        return <LabelFormatter items={record?.data?.supper} />;
      },
    },

    {
      title: 'Staff Name',
      render: (value, record) => {
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={record?.user?.designation}
            fullName={record?.user?.full_name}
          />
        );
      },
    },

    {
      title: 'Actions',
      render: (values, record) => {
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
          <EditFoodFluid query={query} />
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
            isLoading={listState == AsyncState.LOADING}
            data={data}
            columns={TableColum}
          />
        </div>
      )}
      {isEdit && (
        <EditFoodFluid
          onClose={() => setEdit('')}
          edit_id={isEdit}
          query={query}
        />
      )}
    </div>
  );
}
