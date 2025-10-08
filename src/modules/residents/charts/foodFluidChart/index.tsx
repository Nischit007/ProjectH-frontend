import { useEffect, useState } from 'react';

import { useChartApi } from '@/apiHooks';
import { FoodFluidAmountLabels } from '@/utils';
import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyTable,
} from '@/components';
import {
  AsyncState,
  Chart,
  type ChartGeneric,
  type IFoodFluid,
  type IResident,
  type ITableColumns,
} from '@/interfaces';

import EditFoodFluid from './EditFoodFluid';

export default function FoodFluidChart({ resident }: { resident: IResident }) {
  const [isEdit, setEdit] = useState('');

  const { getListHander, listState, list } = useChartApi();

  useEffect(() => {
    getListHander(Chart.FOOD_FLUIDS, resident?.id);
  }, []);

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
    <div className="flex h-full flex-col gap-2 rounded-md bg-white p-4">
      <div className="flex items-center justify-end">
        <EditFoodFluid resident={resident} />
      </div>
      <div className="overflow-x-scroll">
        <MyTable
          isLoading={listState == AsyncState.LOADING}
          data={list[Chart.FOOD_FLUIDS] || []}
          columns={TableColum}
        />
      </div>
      {isEdit && (
        <EditFoodFluid
          onClose={() => setEdit('')}
          edit_id={isEdit}
          resident={resident}
        />
      )}
    </div>
  );
}
