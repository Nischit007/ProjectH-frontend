import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import { AppIcon, type IFoodFluid, type ITableColumns } from '@/interfaces';
import { foodFluidRecords } from '@/utils/mock/foodFluidData';

import EditFoodFluid from './EditFoodFluid';
import { FoodFluidAmountLabels } from '@/utils';

export default function FoodFluidChart() {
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
  const TableColum: ITableColumns<IFoodFluid>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },

    {
      title: 'Breakfast',
      render: (value, record) => {
        return <LabelFormatter items={record?.breakfast} />;
      },
    },

    {
      title: 'Morning Tea',
      render: (value, record) => {
        return <LabelFormatter items={record?.morning_tea} />;
      },
    },

    {
      title: 'Lunch',
      render: (value, record) => {
        return <LabelFormatter items={record?.lunch} />;
      },
    },

    {
      title: 'Afternoon Tea',
      render: (value, record) => {
        return <LabelFormatter items={record?.afternoon_tea} />;
      },
    },

    {
      title: 'Dinner',
      render: (value, record) => {
        return <LabelFormatter items={record?.dinner} />;
      },
    },

    {
      title: 'Supper',
      render: (value, record) => {
        return <LabelFormatter items={record?.supper} />;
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
            description={record?.user.designations?.join(', ')}
            fullName={record?.user.fullName}
          />
        );
      },
    },

    {
      title: 'Actions',
      render: () => {
        return (
          <div className="flex items-center gap-2">
            <MyButton
              iconType={AppIcon.EYE}
              isRounded
              variant="outlined"
              size="middle"
            />
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {},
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
          {/* <span className="text-base font-medium">Records</span>  */}
          <EditFoodFluid />
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={foodFluidRecords} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
